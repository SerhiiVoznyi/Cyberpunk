import { Link } from 'react-router-dom'

import { blogPostPath } from '@/shared/constants/routes'
import type { PostDetail } from '@/shared/posts'
import { POST } from '@landing/content/blog'

/** Links to the newer and older post, when there are any. */
export const PostPager = ({ post }: { post: PostDetail }) =>
  post.newer || post.older ? (
    <nav
      className="post__pager"
      aria-label={POST.pagerLabel}>
      {post.newer && (
        <Link
          to={blogPostPath(post.newer)}
          className="landing-button landing-button--secondary"
          rel="prev">
          {POST.newer}
        </Link>
      )}
      {post.older && (
        <Link
          to={blogPostPath(post.older)}
          className="landing-button landing-button--secondary post__older"
          rel="next">
          {POST.older}
        </Link>
      )}
    </nav>
  ) : null
