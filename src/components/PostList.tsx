import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { PostWithDate } from '../types/post'
import { excerpt, formatDate } from '../utils/format'

interface Props {
  posts: PostWithDate[]
  page: number
}

const PostCard = memo(function PostCard({
  post,
  page,
}: {
  post: PostWithDate
  page: number
}) {
  const to =
    page <= 1
      ? `/post-detail/${post.id}`
      : `/post-detail/${post.id}?fromPage=${page}`

  return (
    <li>
      <Link to={to} className="post-card">
        <div className="post-card-meta">
          <time dateTime={post.createdDate}>{formatDate(post.createdDate)}</time>
          <span className="post-card-dot" aria-hidden="true" />
          <span className="post-card-author">Tác giả #{post.userId}</span>
        </div>
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-excerpt">{excerpt(post.body)}</p>
        <span className="post-card-link">Đọc tiếp →</span>
      </Link>
    </li>
  )
})

export function PostList({ posts, page }: Props) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} page={page} />
      ))}
    </ul>
  )
}
