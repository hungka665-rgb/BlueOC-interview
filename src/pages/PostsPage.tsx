import { useQuery } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchPostsPage, PAGE_SIZE } from '../api/posts'
import { Pagination } from '../components/Pagination'
import { PostList } from '../components/PostList'
import { queryKeys } from '../queryKeys'

export function PostsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Number(searchParams.get('page') ?? 1) || 1)

  const { data: postsPage, isLoading, error } = useQuery({
    queryKey: queryKeys.posts(page),
    queryFn: () => fetchPostsPage(page),
  })

  const posts = postsPage?.posts ?? []
  const total = postsPage?.total ?? 0

  const handlePageChange = (next: number) => {
    setSearchParams(next <= 1 ? {} : { page: String(next) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (isLoading) return <p className="status">Đang tải bài viết…</p>

  if (error) {
    return (
      <p className="status error">
        {error instanceof Error ? error.message : 'Load failed'}
      </p>
    )
  }

  return (
    <>
      <div className="blog-intro">
        <div className="blog-intro-row">
          <div>
            <h1>Bài viết mới nhất</h1>
            <p>
              {total} bài viết · Trang {page} /{' '}
              {Math.ceil(total / PAGE_SIZE) || 1}
            </p>
          </div>
          <Link to="/posts/new" className="btn btn-primary">
            + Tạo bài viết
          </Link>
        </div>
      </div>

      <PostList posts={posts} page={page} />
      <Pagination page={page} total={total} onPageChange={handlePageChange} />
    </>
  )
}
