export const queryKeys = {
  posts: (page: number) => ['posts', page] as const,
  postsRoot: ['posts'] as const,
  post: (id: number) => ['post', id] as const,
  comments: (postId: number) => ['comments', postId] as const,
}
