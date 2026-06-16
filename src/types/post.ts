export interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export interface PostWithDate extends Post {
  createdDate: string
}

export interface CreatePostInput {
  title: string
  body: string
  userId: number
}

export interface UpdatePostInput {
  title: string
  body: string
  userId: number
}

export interface PostsPage {
  posts: PostWithDate[]
  total: number
  page: number
  pageSize: number
}