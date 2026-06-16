import type {
  Post,
  PostWithDate,
  CreatePostInput,
  UpdatePostInput,
  PostsPage,
} from '../types/post'
import {
  addCreated,
  addDeleted,
  addUpdated,
  findLocalPost,
  isDeleted,
  mergePosts,
  nextLocalId,
} from '../storage/postsStore'

const BASE_URL = 'https://jsonplaceholder.typicode.com'
export const PAGE_SIZE = 10

export function withCreatedDate(post: Post, createdDate?: string): PostWithDate {
  if (createdDate) return { ...post, createdDate }
  const date = new Date(2020, 0, 1)
  date.setDate(date.getDate() + post.id)
  return { ...post, createdDate: date.toISOString().split('T')[0] }
}

async function fetchAllRemotePosts(): Promise<PostWithDate[]> {
  const res = await fetch(`${BASE_URL}/posts`)
  if (!res.ok) throw new Error('Failed to fetch posts')
  const posts: Post[] = await res.json()
  return posts.map((p) => withCreatedDate(p))
}

export async function fetchPostsPage(
  page: number,
  limit = PAGE_SIZE,
): Promise<PostsPage> {
  const remote = await fetchAllRemotePosts()
  const merged = mergePosts(remote)
  const total = merged.length
  const start = (page - 1) * limit

  return {
    posts: merged.slice(start, start + limit),
    total,
    page,
    pageSize: limit,
  }
}

export async function fetchPostById(id: number): Promise<PostWithDate> {
  if (isDeleted(id)) throw new Error('Failed to fetch post')

  const local = findLocalPost(id)
  if (local) return local

  const res = await fetch(`${BASE_URL}/posts/${id}`)
  if (!res.ok) throw new Error('Failed to fetch post')
  const post: Post = await res.json()
  return withCreatedDate(post)
}

export async function createPost(input: CreatePostInput): Promise<PostWithDate> {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error('Failed to create post')

  const created = withCreatedDate(
    {
      id: nextLocalId(),
      userId: input.userId,
      title: input.title,
      body: input.body,
    },
    new Date().toISOString().split('T')[0],
  )

  addCreated(created)
  return created
}

export async function updatePost(
  id: number,
  input: UpdatePostInput,
): Promise<PostWithDate> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...input }),
  })
  if (!res.ok) throw new Error('Failed to update post')

  const existing = findLocalPost(id)
  const updated = withCreatedDate(
    { id, ...input },
    existing?.createdDate,
  )

  addUpdated(updated)
  return updated
}

export async function deletePost(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/posts/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete post')
  addDeleted(id)
}
