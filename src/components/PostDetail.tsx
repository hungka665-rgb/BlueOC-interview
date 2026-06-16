import { useState } from 'react'
import type { PostWithDate, CreatePostInput } from '../types/post'
import { formatDate } from '../utils/format'
import { PostComments } from './PostComments'
import { PostForm } from './PostForm'

interface Props {
  post: PostWithDate
  onBack: () => void
  onUpdate: (id: number, data: CreatePostInput) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

export function PostDetail({ post, onBack, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const paragraphs = post.body.split('\n').filter(Boolean)

  const handleUpdate = async (data: CreatePostInput) => {
    await onUpdate(post.id, data)
    setEditing(false)
  }

  const handleDelete = async () => {
    if (!confirm('Xóa bài viết này?')) return
    setDeleting(true)
    try {
      await onDelete(post.id)
    } catch {
      setDeleting(false)
    }
  }

  if (editing) {
    return (
      <div className="post-article">
        <PostForm
          initial={{
            title: post.title,
            body: post.body,
            userId: post.userId,
          }}
          submitLabel="Cập nhật bài viết"
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
        />
      </div>
    )
  }

  return (
    <article className="post-article">
      <div className="article-toolbar">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Quay lại danh sách
        </button>
        <div className="article-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setEditing(true)}
          >
            Sửa
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Đang xóa…' : 'Xóa'}
          </button>
        </div>
      </div>

      <header className="article-header">
        <div className="article-meta">
          <time dateTime={post.createdDate}>{formatDate(post.createdDate)}</time>
          <span className="post-card-dot" aria-hidden="true" />
          <span>Tác giả #{post.userId}</span>
          <span className="post-card-dot" aria-hidden="true" />
          <span>Bài #{post.id}</span>
        </div>
        <h1 className="article-title">{post.title}</h1>
      </header>

      <div className="article-content">
        <div className="article-body">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <PostComments postId={post.id} />
    </article>
  )
}
