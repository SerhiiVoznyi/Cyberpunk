import { AUTOPLAY_GESTURES, SOUNDTRACK_VOLUME } from '@cyberpunk/constants/reader'
import type { Track } from '@cyberpunk/content/soundtrack'

/** The part of an audio element the player drives; a fake one stands in for tests. */
export type AudioLike = Pick<
  HTMLAudioElement,
  | 'play'
  | 'pause'
  | 'paused'
  | 'ended'
  | 'src'
  | 'currentTime'
  | 'muted'
  | 'volume'
  | 'preload'
  | 'addEventListener'
  | 'removeEventListener'
>

export type PlayerState = {
  tracks: readonly Track[]
  index: number
  isPlaying: boolean
  /** The soundtrack started on its own, without a press of play. */
  autoStarted: boolean
}

type PlayerOptions = {
  createAudio: () => AudioLike
  /** Resolves track paths, so a reload of the same file is recognised. */
  origin: string
  /** Autoplay lifts the mute; the provider persists that. */
  onUnmute: () => void
}

/**
 * The soundtrack's audio element and playlist: track loading, wrap-around, autoplay with its
 * fallback to the next user gesture, and play state. Persistence and the hint stay in React.
 * Subscribe with `useSyncExternalStore(player.subscribe, player.getSnapshot)`; the element exists
 * between `connect()` and the cleanup it returns.
 */
export class SoundtrackPlayer {
  private state: PlayerState = { tracks: [], index: 0, isPlaying: false, autoStarted: false }
  private readonly listeners = new Set<() => void>()
  private audio: AudioLike | null = null
  /** The reader turned the soundtrack off; autoplay never overrides that. */
  private off = false
  private autoplayTried = false
  private autoplayPending = false

  constructor(private readonly options: PlayerOptions) {}

  readonly subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  readonly getSnapshot = () => this.state

  get track(): Track | undefined {
    return this.state.tracks[this.state.index]
  }

  connect() {
    const audio = this.options.createAudio()
    audio.preload = 'none'
    audio.volume = SOUNDTRACK_VOLUME
    audio.addEventListener('play', this.onPlay)
    audio.addEventListener('pause', this.onPause)
    audio.addEventListener('ended', this.onEnded)
    this.audio = audio
    return () => {
      audio.pause()
      audio.removeEventListener('play', this.onPlay)
      audio.removeEventListener('pause', this.onPause)
      audio.removeEventListener('ended', this.onEnded)
      this.audio = null
    }
  }

  /** The playable tracks, once probed; the first one starts on its own unless the reader turned it off. */
  setTracks(tracks: readonly Track[]) {
    this.update({ tracks, index: 0 })
    this.load()
    if (!this.track || this.autoplayTried) return
    this.autoplayTried = true
    this.autoplay().catch(() => {
      this.autoplayPending = true
    })
  }

  setOff(off: boolean) {
    this.off = off
    if (off) this.autoplayPending = false
  }

  setMuted(muted: boolean) {
    if (this.audio) this.audio.muted = muted
  }

  /** Plays a paused soundtrack (and unmutes it) or pauses a playing one; returns which. */
  togglePlay(): 'play' | 'pause' | null {
    const audio = this.audio
    if (!audio || !this.track) return null
    if (audio.paused) {
      audio.muted = false
      void audio.play().catch(this.onPlayFailed)
      return 'play'
    }
    audio.pause()
    return 'pause'
  }

  step(delta: number) {
    const { tracks, index } = this.state
    if (tracks.length === 0) return
    this.update({ index: (index + delta + tracks.length) % tracks.length })
    this.load()
  }

  /** Retries a blocked autoplay on the user's next gesture; returns the cleanup. */
  listenForGestures(target: Pick<Window, 'addEventListener' | 'removeEventListener'>) {
    const onGesture = () => {
      if (this.autoplayPending) this.autoplay().catch(this.onPlayFailed)
    }
    AUTOPLAY_GESTURES.forEach((type) => target.addEventListener(type, onGesture))
    return () => AUTOPLAY_GESTURES.forEach((type) => target.removeEventListener(type, onGesture))
  }

  private async autoplay() {
    const audio = this.audio
    if (!audio || !audio.src || !audio.paused || this.off) return
    this.options.onUnmute()
    audio.muted = false
    await audio.play()
    this.autoplayPending = false
    this.update({ autoStarted: true })
  }

  // Points the element at the current track; a playing soundtrack keeps playing across tracks.
  private load() {
    const audio = this.audio
    const track = this.track
    if (!audio || !track) return
    const next = new URL(track.src, this.options.origin).href
    if (audio.src === next) return
    const resume = !audio.paused || audio.ended
    audio.src = next
    if (resume) void audio.play().catch(this.onPlayFailed)
  }

  private update(patch: Partial<PlayerState>) {
    this.state = { ...this.state, ...patch }
    this.listeners.forEach((listener) => listener())
  }

  private readonly onPlay = () => this.update({ isPlaying: true })
  private readonly onPause = () => this.update({ isPlaying: false })
  private readonly onPlayFailed = () => this.update({ isPlaying: false })

  // Advancing a one-track playlist lands on the same index, which would not reload it.
  private readonly onEnded = () => {
    const audio = this.audio
    if (!audio) return
    if (this.state.tracks.length === 1) {
      audio.currentTime = 0
      void audio.play().catch(this.onPlayFailed)
    } else {
      this.step(1)
    }
  }
}
