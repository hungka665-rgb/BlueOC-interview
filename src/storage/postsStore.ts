import type { PostWithDate } from '../types/post'

const STORAGE_KEY = 'blueoc-posts-overlay'

interface PostsOverlay {
  deletedIds: number[]
  created: PostWithDate[]
  updated: Record<string, PostWithDate>
}

const EMPTY: PostsOverlay = { deletedIds: [], created: [], updated: {} }

function read(): PostsOverlay {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY, updated: {} }
    const data = JSON.parse(raw) as PostsOverlay
    return {
      deletedIds: data.deletedIds ?? [],
      created: data.created ?? [],
      updated: data.updated ?? {},
    }
  } catch {
    return { deletedIds: [], created: [], updated: {} }
  }
}

function write(overlay: PostsOverlay) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overlay))
}

export function getOverlay(): PostsOverlay {
  return read()
}

export function nextLocalId(): number {
  const overlay = read()
  const ids = overlay.created.map((p) => p.id)
  return Math.max(100, ...ids, 0) + 1
}

export function addCreated(post: PostWithDate) {
  const overlay = read()
  overlay.created = [post, ...overlay.created.filter((p) => p.id !== post.id)]
  write(overlay)
}

export function addUpdated(post: PostWithDate) {
  const overlay = read()
  overlay.updated[String(post.id)] = post
  overlay.created = overlay.created.map((p) =>
    p.id === post.id ? post : p,
  )
  write(overlay)
}

export function addDeleted(id: number) {
  const overlay = read()
  if (!overlay.deletedIds.includes(id)) {
    overlay.deletedIds.push(id)
  }
  delete overlay.updated[String(id)]
  overlay.created = overlay.created.filter((p) => p.id !== id)
  write(overlay)
}

export function mergePosts(remotePosts: PostWithDate[]): PostWithDate[] {
  const { deletedIds, created, updated } = read()
  const deleted = new Set(deletedIds)

  const merged = remotePosts
    .filter((p) => !deleted.has(p.id))
    .map((p) => updated[String(p.id)] ?? p)

  const localOnly = created.filter((p) => !deleted.has(p.id))

  return [...localOnly, ...merged].sort((a, b) => b.id - a.id)
}

export function isDeleted(id: number): boolean {
  return read().deletedIds.includes(id)
}

export function findLocalPost(id: number): PostWithDate | null {
  const { deletedIds, created, updated } = read()
  if (deletedIds.includes(id)) return null

  const updatedPost = updated[String(id)]
  if (updatedPost) return updatedPost

  return created.find((p) => p.id === id) ?? null
}
