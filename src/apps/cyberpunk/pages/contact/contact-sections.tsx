import { HazardRule, SocialLinks, Sticker, TagChips } from '@cyberpunk/components'
import { PROFILE } from '@cyberpunk/content/profile'
import { STICKERS } from '@cyberpunk/content/stickers'
import { artbookMessages } from '@cyberpunk/i18n/messages'
import { useDecorated } from '@cyberpunk/lib/reader'

const { labels: LABELS, contactPage } = artbookMessages.get()

export const ContactChannels = () => {
  const decorated = useDecorated()
  return (
    <>
      <p className="status-tag">{PROFILE.availability.status}</p>
      <p className="sheet-text sheet-text--lead">{PROFILE.availability.statement}</p>
      <p className="sheet-text">{PROFILE.availability.invitation}</p>
      <h3 className="sheet-subhead">{LABELS.topics}</h3>
      <p className="sheet-text">{PROFILE.topics}</p>
      <TagChips
        items={PROFILE.talkAbout}
        label={LABELS.topics}
      />
      {decorated ? (
        <HazardRule
          tone="ink"
          className="contact__rule"
        />
      ) : (
        <h3 className="sheet-subhead contact__links-head">{contactPage.openChannel}</h3>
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
        <dt>{LABELS.status}</dt>
        <dd>{PROFILE.availability.status}</dd>
        <dt>{LABELS.role}</dt>
        <dd>{PROFILE.role}</dd>
        <dt>{LABELS.base}</dt>
        <dd>{PROFILE.location}</dd>
        <dt>{LABELS.timeZone}</dt>
        <dd>CET · UTC+1</dd>
        <dt>{LABELS.handle}</dt>
        <dd>{PROFILE.handle}</dd>
        <dt>{LABELS.languages}</dt>
        <dd>{PROFILE.languages.map((language) => language.name).join(' · ')}</dd>
      </dl>
    </>
  )
}
