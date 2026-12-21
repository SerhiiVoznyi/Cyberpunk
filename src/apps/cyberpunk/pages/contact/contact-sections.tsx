import { HazardRule, SocialLinks, Sticker, TagChips } from '@cyberpunk/components'
import { PROFILE } from '@cyberpunk/content/profile'
import { STICKERS } from '@cyberpunk/content/stickers'
import { useDecorated } from '@cyberpunk/lib/reader'

export const ContactChannels = () => {
  const decorated = useDecorated()
  return (
    <>
      <p className="status-tag">{PROFILE.availability.status}</p>
      <p className="sheet-text sheet-text--lead">{PROFILE.availability.statement}</p>
      <p className="sheet-text">{PROFILE.availability.invitation}</p>
      <h3 className="sheet-subhead">Topics</h3>
      <p className="sheet-text">{PROFILE.topics}</p>
      <TagChips
        items={PROFILE.talkAbout}
        label="Topics"
      />
      {decorated ? (
        <HazardRule
          tone="ink"
          className="contact__rule"
        />
      ) : (
        <h3 className="sheet-subhead contact__links-head">Open a channel</h3>
      )}
      <SocialLinks />
    </>
  )
}

export const ContactSignal = () => {
  const decorated = useDecorated()
  return (
    <>
      {decorated && (
        <Sticker
          src={STICKERS.antenna}
          rotate={6}
          size="lg"
        />
      )}
      <dl className="data-rows">
        <dt>Status</dt>
        <dd>{PROFILE.availability.status}</dd>
        <dt>Role</dt>
        <dd>{PROFILE.role}</dd>
        <dt>Base</dt>
        <dd>{PROFILE.location}</dd>
        <dt>Time zone</dt>
        <dd>CET · UTC+1</dd>
        <dt>Handle</dt>
        <dd>{PROFILE.handle}</dd>
        <dt>Languages</dt>
        <dd>{PROFILE.languages.map((language) => language.name).join(' · ')}</dd>
      </dl>
    </>
  )
}
