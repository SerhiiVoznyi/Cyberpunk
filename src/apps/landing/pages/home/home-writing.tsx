import './home-writing.sass'

import { Link } from 'react-router-dom'

import { getJournalManifest } from '@/shared/posts'
import { ArrowRightIcon } from '@landing/components/icons/icons'
import { PostCard } from '@landing/components/post-card/post-card'
import { BLOG } from '@landing/content/blog'
import { SECTIONS, WRITING } from '@landing/content/home'

import { SectionHead } from './section-head'

// The newest summaries ship in the manifest, so this section never waits on a request.
export const HomeWriting = () => {
  const latest = getJournalManifest().latest.slice(0, BLOG.latest.count)
  if (latest.length === 0) return null

  return (
    <section
      id={SECTIONS.writing}
      className="writing landing-section"
      aria-labelledby={`${SECTIONS.writing}-title`}>
      <div className="landing-column landing-column--max">
        <div className="writing__head">
          <SectionHead
            id={SECTIONS.writing}
            kicker={WRITING.kicker}
            title={BLOG.latest.title}
          />
          <Link
            to="/blog"
            className="writing__all">
            {BLOG.latest.all}
            <ArrowRightIcon />
          </Link>
        </div>
        <ul className="writing__list">
          {latest.map((post) => (
            <li
              key={post.slug}
              className="landing-reveal">
              <PostCard
                post={post}
                headingLevel={3}
                withArt
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
