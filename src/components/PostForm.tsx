import { useState, type FormEvent } from 'react'
import type { CreatePostInput } from '../types/post'

interface Props {
  initial?: CreatePostInput
  submitLabel: string
  onSubmit: (data: CreatePostInput) => Promise<void>
  onCancel: () => void
}

export function PostForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [body, setBody] = useState(initial?.body ?? '')
  const [userId, setUserId] = useState(initial?.userId ?? 1)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    setSaving(true)
    setError(null)
    try {
      await onSubmit({ title: title.trim(), body: body.trim(), userId })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2 className="post-form-title">{submitLabel}</h2>

      {error && <p className="form-error">{error}</p>}

      <label className="form-field">
        <span>Tiêu đề</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Nhập tiêu đề bài viết"
        />
      </label>

      <label className="form-field">
        <span>Nội dung</span>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={6}
          placeholder="Nhập nội dung bài viết"
        />
      </label>

      <label className="form-field">
        <span>Tác giả (User ID)</span>
        <input
          type="number"
          min={1}
          max={10}
          value={userId}
          onChange={(e) => setUserId(Number(e.target.value))}
          required
        />
      </label>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Hủy
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Đang lưu…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
