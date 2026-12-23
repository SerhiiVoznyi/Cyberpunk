import './post-row.sass'

import { Link } from 'react-router-dom'

import { blogPostPath } from '@/shared/constants/routes'
import { langOf } from '@/shared/i18n/active-locale'
import type { PostSummary } from '@/shared/posts'
import { LIST_COVER_SIZE } from '@landing/constants/assets'
import { BLOG } from '@landing/content/blog'

import { ArrowRightIcon } from '../icons/icons'
import { PostMetaLine } from '../post-meta-line/post-meta-line'
import { SceneImage } from '../scene-image/scene-image'
import { TagList } from '../tag-list/tag-list'

type PostRowProps = {
  post: PostSummary
}

/** One full-width entry in the `/blog` list: copy on the left, the post's `listCover` scene on the right. */
export const PostRow = ({ post }: PostRowProps) => (
  <article className="post-row">
    {post.listCover && (
      <div
        className="post-row__art"
        aria-hidden="true">
        <SceneImage art={{ src: post.listCover, ...LIST_COVER_SIZE }} />
      </div>
    )}
    <div className="post-row__body">
      <PostMetaLine
        post={post}
        className="post-row__meta"
      />
      <h2
        className="post-row__title"
        lang={langOf(post.locale)}>
        <Link
          to={blogPostPath(post.slug)}
          className="post-row__link">
          {post.title}
        </Link>
      </h2>
      {post.summary && (
        <p
          className="post-row__summary"
          lang={langOf(post.locale)}>
          {post.summary}
        </p>
      )}
      <div className="post-row__footer">
        {post.tags.length > 0 && (
          <TagList
            tags={post.tags}
            className="post-row__tags"
          />
        )}
        <span
          className="post-row__cue"
          aria-hidden="true">
          {BLOG.read}
          <ArrowRightIcon />
        </span>
      </div>
    </div>
  </article>
)

/** Placeholder with the row's footprint, art box included, while a page of posts loads. */
export const PostRowSkeleton = () => (
  <div
    className="post-row post-row--skeleton"
    aria-hidden="true">
    <span className="post-row__art" />
    <span className="post-row__body">
      <span className="post-row__bar post-row__bar--short" />
      <span className="post-row__bar post-row__bar--title" />
      <span className="post-row__bar" />
      <span className="post-row__bar" />
    </span>
  </div>
)
