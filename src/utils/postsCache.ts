import type { PostWithDate, PostsPage } from '../types/post'

export function updatePostsPage(
  pageData: PostsPage,
  updater: (posts: PostWithDate[]) => PostWithDate[],
  totalDelta = 0,
): PostsPage {
  return {
    ...pageData,
    posts: updater(pageData.posts),
    total: Math.max(0, pageData.total + totalDelta),
  }
}
