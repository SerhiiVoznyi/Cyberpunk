import { CHROME } from '@cyberpunk/content/chrome'
import { useSoundtrack } from '@cyberpunk/lib/audio'
import { pad2 } from '@cyberpunk/services'

import { HudButton } from '../hud-button/hud-button'

export const SoundtrackControls = () => {
  const {
    isAvailable,
    track,
    trackNumber,
    isPlaying,
    isMuted,
    isHinting,
    togglePlay,
    next,
    previous,
    toggleMute,
  } = useSoundtrack()

  return (
    <>
      <div
        className="soundtrack"
        role="group"
        aria-label={CHROME.soundtrack}>
        <p className="soundtrack__readout">
          {isAvailable && track ? (
            <>
              <span>{pad2(trackNumber)}</span> — {track.title}
            </>
          ) : (
            <>
              <span>00</span> — {CHROME.soundtrackOffline}
            </>
          )}
        </p>
        <HudButton
          icon="la-step-backward"
          label={CHROME.previousTrack}
          variant="ghost"
          disabled={!isAvailable}
          onClick={previous}
          className="soundtrack__skip"
        />
        <HudButton
          icon={isPlaying ? 'la-pause' : 'la-play'}
          label={isPlaying ? CHROME.pause : CHROME.play}
          variant="ghost"
          disabled={!isAvailable}
          onClick={togglePlay}
        />
        <HudButton
          icon="la-step-forward"
          label={CHROME.nextTrack}
          variant="ghost"
          disabled={!isAvailable}
          onClick={next}
          className="soundtrack__skip"
        />
      </div>
      <HudButton
        icon={isMuted ? 'la-volume-mute' : 'la-volume-up'}
        label={CHROME.mute}
        pressed={isMuted}
        disabled={!isAvailable}
        onClick={toggleMute}
        className={isHinting ? 'soundtrack-beacon' : undefined}
      />
    </>
  )
}
