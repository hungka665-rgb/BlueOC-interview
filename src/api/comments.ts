import type { Comment, CreateCommentInput } from '../types/comment'

const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchCommentsByPostId(
  postId: number,
): Promise<Comment[]> {
  const res = await fetch(`${BASE_URL}/posts/${postId}/comments`)
  if (!res.ok) throw new Error('Failed to fetch comments')
  return res.json()
}

export async function createComment(
  input: CreateCommentInput,
): Promise<Comment> {
  const res = await fetch(`${BASE_URL}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error('Failed to create comment')
  return res.json()
}
