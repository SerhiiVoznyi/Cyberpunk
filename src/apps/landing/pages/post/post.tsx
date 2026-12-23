import './post.sass'

import { Suspense, use } from 'react'
import { Link, useParams } from 'react-router-dom'

import { BLOG_PATH, blogPostPath, CYBERPUNK_BASE } from '@/shared/constants/routes'
import { langOf, localHref } from '@/shared/i18n/active-locale'
import { fetchPost, type PostDetail } from '@/shared/posts'
import { pageTitle } from '@/shared/site'
import { ErrorBoundary } from '@landing/components/error-boundary/error-boundary'
import { ArrowRightIcon } from '@landing/components/icons/icons'
import { LoadError } from '@landing/components/load-error/load-error'
import { NotFoundContent } from '@landing/components/not-found-content/not-found-content'
import { usePageMeta } from '@landing/components/page-meta/use-page-meta'
import { PageShell } from '@landing/components/page-shell/page-shell'
import { PostCard } from '@landing/components/post-card/post-card'
import { PostMetaLine } from '@landing/components/post-meta-line/post-meta-line'
import { Prose } from '@landing/components/prose/prose'
import { RELATED_POSTS_TITLE_ID } from '@landing/constants/dom'
import { BLOG, POST } from '@landing/content/blog'

import { PostPager } from './post-pager'
import { PostTags } from './post-tags'

const PostArticle = ({ post }: { post: PostDetail }) => {
  // A post without a translation shows the original, so its canonical page is the original's.
  usePageMeta({
    description: post.summary,
    path: blogPostPath(post.slug),
    locale: post.locale,
  })
  const lang = langOf(post.locale)

  return (
    <article className="post landing-column">
      <title>{pageTitle(post.title)}</title>
      <Link
        to={BLOG_PATH}
        className="post__back">
        {POST.back}
      </Link>
      {lang && <p className="post__notice">{POST.untranslated}</p>}
      <header className="post__header">
        <PostMetaLine
          post={post}
          className="post__meta"
        />
        <h1
          className="post__title"
          lang={lang}>
          {post.title}
        </h1>
        {post.summary && (
          <p
            className="post__lead"
            lang={lang}>
            {post.summary}
          </p>
        )}
        {post.tags.length > 0 && <PostTags tags={post.tags} />}
      </header>
      {post.cover && (
        <img
          className="post__cover"
          src={post.cover}
          alt=""
          decoding="async"
        />
      )}
      <Prose
        html={post.html}
        lang={lang}
      />
      <p className="post__edition">
        <a
          href={localHref(`${CYBERPUNK_BASE}${blogPostPath(post.slug)}`)}
          className="post__edition-link">
          {BLOG.edition}
          <ArrowRightIcon />
        </a>
      </p>
      <PostPager post={post} />
      {post.related.length > 0 && (
        <section
          className="post__related"
          aria-labelledby={RELATED_POSTS_TITLE_ID}>
          <h2
            id={RELATED_POSTS_TITLE_ID}
            className="post__related-title">
            {POST.related}
          </h2>
          <ul className="post__related-list">
            {post.related.map((item) => (
              <li key={item.slug}>
                <PostCard post={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

const PostContent = ({ slug }: { slug: string }) => {
  const post = use(fetchPost(slug))
  return post ? (
    <PostArticle post={post} />
  ) : (
    <NotFoundContent
      title={POST.missing.title}
      text={POST.missing.text}
    />
  )
}

const PostLoading = () => (
  <div
    className="post landing-column post--loading"
    role="status">
    <span className="visually-hidden">{POST.loading}</span>
    <span
      className="post__bar post__bar--short"
      aria-hidden="true"
    />
    <span
      className="post__bar post__bar--title"
      aria-hidden="true"
    />
    <span
      className="post__bar"
      aria-hidden="true"
    />
  </div>
)

export const PostPage = () => {
  const { slug = '' } = useParams()

  return (
    <PageShell className="post-page">
      <ErrorBoundary
        key={slug}
        fallback={(retry) => (
          <LoadError
            className="post landing-column"
            message={POST.error}
            retryLabel={POST.retry}
            retry={retry}
          />
        )}>
        <Suspense fallback={<PostLoading />}>
          <PostContent slug={slug} />
        </Suspense>
      </ErrorBoundary>
    </PageShell>
  )
}
