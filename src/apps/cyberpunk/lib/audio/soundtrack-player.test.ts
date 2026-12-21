import { describe, expect, it, vi } from 'vitest'

import type { Track } from '@cyberpunk/content/soundtrack'

import { type AudioLike, SoundtrackPlayer } from './soundtrack-player'

const TRACKS: Track[] = [
  { id: 'a', title: 'A', artist: 'X', src: '/a.mp3' },
  { id: 'b', title: 'B', artist: 'X', src: '/b.mp3' },
]

/** An audio element that plays unless `blocked`, and fires its events synchronously. */
const fakeAudio = (blocked = false) => {
  const handlers = new Map<string, Set<() => void>>()
  const fire = (type: string) => handlers.get(type)?.forEach((handler) => handler())
  const audio = {
    paused: true,
    ended: false,
    src: '',
    currentTime: 0,
    muted: true,
    volume: 1,
    preload: 'auto',
    play: vi.fn(() => {
      if (blocked) return Promise.reject(new Error('NotAllowedError'))
      audio.paused = false
      fire('play')
      return Promise.resolve()
    }),
    pause: vi.fn(() => {
      audio.paused = true
      fire('pause')
    }),
    addEventListener: (type: string, handler: () => void) => {
      handlers.set(type, (handlers.get(type) ?? new Set()).add(handler))
    },
    removeEventListener: (type: string, handler: () => void) => {
      handlers.get(type)?.delete(handler)
    },
    fire,
  }
  return audio
}

const playerFor = (audio: ReturnType<typeof fakeAudio>, onUnmute = vi.fn()) => {
  const player = new SoundtrackPlayer({
    createAudio: () => audio as unknown as AudioLike,
    origin: 'https://x.test',
    onUnmute,
  })
  player.connect()
  return player
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('SoundtrackPlayer', () => {
  it('starts the first track on its own and unmutes', async () => {
    const audio = fakeAudio()
    const onUnmute = vi.fn()
    const player = playerFor(audio, onUnmute)
    player.setTracks(TRACKS)
    await settle()
    expect(audio.src).toBe('https://x.test/a.mp3')
    expect(onUnmute).toHaveBeenCalled()
    expect(player.getSnapshot()).toMatchObject({ isPlaying: true, autoStarted: true })
  })

  it('never autoplays once the reader turned it off', async () => {
    const audio = fakeAudio()
    const player = playerFor(audio)
    player.setOff(true)
    player.setTracks(TRACKS)
    await settle()
    expect(audio.play).not.toHaveBeenCalled()
  })

  it('retries a blocked autoplay on the next gesture', async () => {
    const audio = fakeAudio(true)
    const player = playerFor(audio)
    const target = new EventTarget()
    const stop = player.listenForGestures(target as unknown as Window)
    player.setTracks(TRACKS)
    await settle()
    expect(player.getSnapshot().isPlaying).toBe(false)
    target.dispatchEvent(new Event('click'))
    expect(audio.play).toHaveBeenCalledTimes(2)
    stop()
  })

  it('wraps around the playlist and keeps playing across tracks', async () => {
    const audio = fakeAudio()
    const player = playerFor(audio)
    player.setTracks(TRACKS)
    await settle()
    audio.ended = true
    audio.fire('ended')
    expect(player.track?.id).toBe('b')
    expect(audio.src).toBe('https://x.test/b.mp3')
    player.step(1)
    expect(player.track?.id).toBe('a')
    player.step(-1)
    expect(player.track?.id).toBe('b')
  })

  it('toggles play and pause', async () => {
    const audio = fakeAudio()
    const player = playerFor(audio)
    player.setOff(true)
    player.setTracks(TRACKS)
    expect(player.togglePlay()).toBe('play')
    await settle()
    expect(player.getSnapshot().isPlaying).toBe(true)
    expect(player.togglePlay()).toBe('pause')
    expect(player.getSnapshot().isPlaying).toBe(false)
  })
})
