import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocalStorage } from '@mantine/hooks'

import { SOUNDTRACK, type Track } from '@cyberpunk/content/soundtrack'

import { SoundtrackContext } from './audio-context'

const VOLUME = 0.35
/** How long the off switch is highlighted after the soundtrack starts on its own. */
const HINT_MS = 20_000
// Browsers only allow audible playback after one of these, so a blocked autoplay waits for it.
const GESTURES = ['click', 'keydown', 'touchend'] as const

// The dev server and SPA hosts answer missing files with index.html, so a 200 is not enough.
const probeTrack = async (track: Track) => {
  try {
    const response = await fetch(track.src, { method: 'HEAD' })
    const type = response.headers.get('content-type') ?? ''
    return response.ok && type.startsWith('audio') ? track : null
  } catch {
    return null
  }
}

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [tracks, setTracks] = useState<readonly Track[]>([])
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useLocalStorage({ key: 'sv:muted', defaultValue: true })
  // Read on the first render: the autoplay decision cannot wait for the storage effect.
  const [isOff, setIsOff] = useLocalStorage({
    key: 'sv:soundtrack-off',
    defaultValue: false,
    getInitialValueInEffect: false,
  })
  const [hintSeen, setHintSeen] = useLocalStorage({
    key: 'sv:soundtrack-hint-seen',
    defaultValue: false,
    getInitialValueInEffect: false,
  })
  const [autoStarted, setAutoStarted] = useState(false)
  const [hintExpired, setHintExpired] = useState(false)
  // Gesture listeners run right after a control's click handler, before its state commits.
  const offRef = useRef(isOff)
  const autoplayTriedRef = useRef(false)
  const autoplayPendingRef = useRef(false)

  const rememberOff = useCallback(
    (off: boolean) => {
      offRef.current = off
      if (off) autoplayPendingRef.current = false
      setIsOff(off)
      setHintSeen(true)
    },
    [setIsOff, setHintSeen],
  )

  useEffect(() => {
    let cancelled = false
    void Promise.all(SOUNDTRACK.map(probeTrack)).then((results) => {
      if (!cancelled) setTracks(results.filter((track): track is Track => track !== null))
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = VOLUME
    audioRef.current = audio

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || tracks.length === 0) return
    // Advancing a one-track playlist lands on the same index, which would not trigger a reload.
    const onEnded = () => {
      if (tracks.length === 1) {
        audio.currentTime = 0
        void audio.play().catch(() => setIsPlaying(false))
      } else {
        setIndex((current) => (current + 1) % tracks.length)
      }
    }
    audio.addEventListener('ended', onEnded)
    return () => audio.removeEventListener('ended', onEnded)
  }, [tracks.length])

  const track = tracks[index]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !track) return
    const nextSrc = new URL(track.src, window.location.origin).href
    if (audio.src === nextSrc) return
    const resume = !audio.paused || audio.ended
    audio.src = nextSrc
    if (resume) void audio.play().catch(() => setIsPlaying(false))
  }, [track])

  const autoplay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || !audio.src || !audio.paused || offRef.current) return
    setIsMuted(false)
    audio.muted = false
    await audio.play()
    autoplayPendingRef.current = false
    setAutoStarted(true)
  }, [setIsMuted])

  // Music starts with the artbook unless the reader turned it off on an earlier visit.
  useEffect(() => {
    if (!track || autoplayTriedRef.current) return
    autoplayTriedRef.current = true
    autoplay().catch(() => {
      autoplayPendingRef.current = true
    })
  }, [track, autoplay])

  useEffect(() => {
    const onGesture = () => {
      if (autoplayPendingRef.current) autoplay().catch(() => setIsPlaying(false))
    }
    GESTURES.forEach((type) => window.addEventListener(type, onGesture))
    return () => GESTURES.forEach((type) => window.removeEventListener(type, onGesture))
  }, [autoplay])

  const isHinting = autoStarted && isPlaying && !hintSeen && !hintExpired

  useEffect(() => {
    if (!isHinting) return
    const timer = window.setTimeout(() => setHintExpired(true), HINT_MS)
    return () => window.clearTimeout(timer)
  }, [isHinting])

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = isMuted
  }, [isMuted])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !track) return
    if (audio.paused) {
      // Pressing play is a clear request to hear something, so it also lifts the mute.
      rememberOff(false)
      setIsMuted(false)
      audio.muted = false
      void audio.play().catch(() => setIsPlaying(false))
    } else {
      rememberOff(true)
      audio.pause()
    }
  }, [track, setIsMuted, rememberOff])

  const step = useCallback(
    (delta: number) => {
      if (tracks.length === 0) return
      setHintSeen(true)
      setIndex((current) => (current + delta + tracks.length) % tracks.length)
    },
    [tracks.length, setHintSeen],
  )
  const next = useCallback(() => step(1), [step])
  const previous = useCallback(() => step(-1), [step])
  // A muted soundtrack stays off on the next visit; unmuting lets it start again.
  const toggleMute = useCallback(() => {
    rememberOff(!isMuted)
    setIsMuted(!isMuted)
  }, [isMuted, setIsMuted, rememberOff])

  const value = useMemo(
    () => ({
      isAvailable: tracks.length > 0,
      track,
      trackNumber: index + 1,
      isPlaying,
      isMuted,
      isHinting,
      togglePlay,
      next,
      previous,
      toggleMute,
    }),
    [
      tracks.length,
      track,
      index,
      isPlaying,
      isMuted,
      isHinting,
      togglePlay,
      next,
      previous,
      toggleMute,
    ],
  )

  return <SoundtrackContext value={value}>{children}</SoundtrackContext>
}
