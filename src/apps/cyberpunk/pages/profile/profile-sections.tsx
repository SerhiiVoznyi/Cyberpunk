import {
  CorpName,
  HalftoneOverlay,
  NdaNote,
  Sticker,
  TagChips,
} from '@cyberpunk/components'
import { ROLE_STACK_ITEMS } from '@cyberpunk/constants/ui'
import { EMPLOYERS } from '@cyberpunk/content/career'
import { PROFILE } from '@cyberpunk/content/profile'
import { STICKERS } from '@cyberpunk/content/stickers'
import { useDecorated } from '@cyberpunk/lib/reader'

import { GlanceStrip } from './glance-strip'

const current = EMPLOYERS.at(0)

export const ProfileSummary = () => {
  const decorated = useDecorated()
  return (
  <>
    {decorated && (
      <>
        <HalftoneOverlay />
        <Sticker
          src={STICKERS.terminal}
          rotate={7}
        />
      </>
    )}
    <p className="sheet-text sheet-text--lead">{PROFILE.summary}</p>
    <GlanceStrip />
    <p className="sheet-text">{PROFILE.about}</p>
    <h3 className="sheet-subhead">What I focus on</h3>
    <ul className="sheet-list">
      {PROFILE.focus.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    <p className="sheet-text">{PROFILE.values}</p>
  </>
  )
}

export const ProfileRole = () => {
  const decorated = useDecorated()
  return (
  <>
    {decorated && (
      <Sticker
        src={STICKERS.nodes}
        rotate={-6}
      />
    )}
    <dl className="data-rows">
      <dt>Role</dt>
      <dd>{PROFILE.role}</dd>
      {current && (
        <>
          <dt>Company</dt>
          <dd>
            <CorpName corp={current.corp} />
          </dd>
        </>
      )}
      <dt>Discipline</dt>
      <dd>{PROFILE.title}</dd>
      <dt>Base</dt>
      <dd>{PROFILE.location}</dd>
      <dt>Experience</dt>
      <dd>{PROFILE.experience}</dd>
      <dt>Stack</dt>
      <dd>{PROFILE.stack.slice(0, ROLE_STACK_ITEMS).join(' · ')}</dd>
    </dl>
    <NdaNote />
  </>
  )
}

export const ProfileEducation = () => {
  const decorated = useDecorated()
  return (
  <>
    {decorated && (
      <Sticker
        src={STICKERS.chip}
        rotate={5}
      />
    )}
    <h3 className="sheet-subhead">{PROFILE.education.degree}</h3>
    <p className="sheet-text">
      {PROFILE.education.field}
      <br />
      <strong>{PROFILE.education.school}</strong> · {PROFILE.education.note}
    </p>
    <h3 className="sheet-subhead">Languages</h3>
    <dl className="data-rows profile__languages">
      {PROFILE.languages.map((language) => (
        <div key={language.name}>
          <dt>{language.name}</dt>
          <dd>{language.level}</dd>
        </div>
      ))}
    </dl>
    <h3 className="sheet-subhead">Credentials</h3>
    <TagChips items={PROFILE.credentials} />
  </>
  )
}
