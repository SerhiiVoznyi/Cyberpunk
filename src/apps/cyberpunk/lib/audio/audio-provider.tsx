import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react'

import { STORAGE } from '@cyberpunk/constants/storage'
import { SOUNDTRACK_HINT_MS } from '@cyberpunk/constants/timing'
import { SOUNDTRACK, type Track } from '@cyberpunk/content/soundtrack'

import { useStored } from '../reader/use-stored'
import { SoundtrackContext } from './audio-context'
import { SoundtrackPlayer } from './soundtrack-player'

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
  const [isMuted, setIsMuted] = useStored(STORAGE.muted)
  // Read on the first render: the autoplay decision cannot wait for the storage effect.
  const [isOff, setIsOff] = useStored(STORAGE.soundtrackOff)
  const [hintSeen, setHintSeen] = useStored(STORAGE.soundtrackHintSeen)
  const [hintExpired, setHintExpired] = useState(false)
  const [player] = useState(() => {
    const created = new SoundtrackPlayer({
      createAudio: () => new Audio(),
      origin: window.location.origin,
      onUnmute: () => setIsMuted(false),
    })
    created.setOff(isOff)
    return created
  })
  const { tracks, index, isPlaying, autoStarted } = useSyncExternalStore(
    player.subscribe,
    player.getSnapshot,
  )

  useEffect(() => player.connect(), [player])

  useEffect(() => {
    let cancelled = false
    void Promise.all(SOUNDTRACK.map(probeTrack)).then((results) => {
      if (!cancelled) player.setTracks(results.filter((track) => track !== null))
    })
    return () => {
      cancelled = true
    }
  }, [player])

  useEffect(() => player.listenForGestures(window), [player])

  useEffect(() => player.setMuted(isMuted), [player, isMuted])

  const rememberOff = useCallback(
    (off: boolean) => {
      player.setOff(off)
      setIsOff(off)
      setHintSeen(true)
    },
    [player, setIsOff, setHintSeen],
  )

  const isHinting = autoStarted && isPlaying && !hintSeen && !hintExpired

  useEffect(() => {
    if (!isHinting) return
    const timer = window.setTimeout(() => setHintExpired(true), SOUNDTRACK_HINT_MS)
    return () => window.clearTimeout(timer)
  }, [isHinting])

  const togglePlay = useCallback(() => {
    const result = player.togglePlay()
    // Pressing play is a clear request to hear something, so it also lifts the mute.
    if (result === 'play') {
      rememberOff(false)
      setIsMuted(false)
    } else if (result === 'pause') {
      rememberOff(true)
    }
  }, [player, setIsMuted, rememberOff])

  const step = useCallback(
    (delta: number) => {
      if (tracks.length === 0) return
      setHintSeen(true)
      player.step(delta)
    },
    [player, tracks.length, setHintSeen],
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
      track: tracks[index],
      trackNumber: index + 1,
      isPlaying,
      isMuted,
      isHinting,
      togglePlay,
      next,
      previous,
      toggleMute,
    }),
    [tracks, index, isPlaying, isMuted, isHinting, togglePlay, next, previous, toggleMute],
  )

  return <SoundtrackContext value={value}>{children}</SoundtrackContext>
}
