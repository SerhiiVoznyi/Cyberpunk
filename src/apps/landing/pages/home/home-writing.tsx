import './home-writing.sass'

import { Link } from 'react-router-dom'

import { BLOG_PATH } from '@/shared/constants/routes'
import { getJournalManifest } from '@/shared/posts'
import { ArrowRightIcon } from '@landing/components/icons/icons'
import { PostCard } from '@landing/components/post-card/post-card'
import { SECTIONS } from '@landing/constants/routes'
import { LATEST_POSTS } from '@landing/constants/ui'
import { BLOG } from '@landing/content/blog'
import { WRITING } from '@landing/content/home'

import { HomeSection } from './home-section'
import { SectionHead } from './section-head'

// The newest summaries ship in the manifest, so this section never waits on a request.
export const HomeWriting = () => {
  const latest = getJournalManifest().latest.slice(0, LATEST_POSTS)
  if (latest.length === 0) return null

  return (
    <HomeSection
      id={SECTIONS.writing}
      className="writing">
      <div className="landing-column landing-column--max">
        <div className="writing__head">
          <SectionHead
            id={SECTIONS.writing}
            kicker={WRITING.kicker}
            title={BLOG.latest.title}
          />
          <Link
            to={BLOG_PATH}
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
                withArt
              />
            </li>
          ))}
        </ul>
      </div>
    </HomeSection>
  )
}
