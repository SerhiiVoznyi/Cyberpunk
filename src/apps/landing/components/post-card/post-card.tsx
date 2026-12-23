import './post-card.sass'

import { Link } from 'react-router-dom'

import { blogPostPath } from '@/shared/constants/routes'
import { langOf } from '@/shared/i18n/active-locale'
import type { PostSummary } from '@/shared/posts'
import { LIST_COVER_SIZE } from '@landing/constants/assets'

import { PostMetaLine } from '../post-meta-line/post-meta-line'
import { SceneImage } from '../scene-image/scene-image'
import { TagList } from '../tag-list/tag-list'

type PostCardProps = {
  post: PostSummary
  /** Show the post's `listCover` scene as the card header (home "Latest writing"). */
  withArt?: boolean
}

/** A post teaser card; its title is an `h3`, under a section heading. */
export const PostCard = ({ post, withArt = false }: PostCardProps) => {
  const art = withArt ? post.listCover : undefined

  return (
    <article className={art ? 'post-card post-card--art' : 'post-card'}>
      {art && (
        <div
          className="post-card__art"
          aria-hidden="true">
          <SceneImage art={{ src: art, ...LIST_COVER_SIZE }} />
        </div>
      )}
      <PostMetaLine
        post={post}
        className="post-card__meta"
      />
      <h3
        className="post-card__title"
        lang={langOf(post.locale)}>
        <Link
          to={blogPostPath(post.slug)}
          className="post-card__link">
          {post.title}
        </Link>
      </h3>
      {post.summary && (
        <p
          className="post-card__summary"
          lang={langOf(post.locale)}>
          {post.summary}
        </p>
      )}
      {post.tags.length > 0 && (
        <TagList
          tags={post.tags}
          className="post-card__tags"
        />
      )}
    </article>
  )
}
