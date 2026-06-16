import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { fetchPostById } from '../api/posts'
import { findLocalPost } from '../storage/postsStore'
import { PostDetail } from '../components/PostDetail'
import { usePostMutations } from '../hooks/usePostMutations'
import { queryKeys } from '../queryKeys'
import type { CreatePostInput, PostWithDate, PostsPage } from '../types/post'

function findCachedPost(
  queryClient: ReturnType<typeof useQueryClient>,
  postId: number,
): PostWithDate | null {
  const fromStore = findLocalPost(postId)
  if (fromStore) return fromStore

  const fromDetail = queryClient.getQueryData<PostWithDate>(
    queryKeys.post(postId),
  )
  if (fromDetail) return fromDetail

  const pages = queryClient.getQueriesData<PostsPage>({
    queryKey: queryKeys.postsRoot,
  })
  for (const [, pageData] of pages) {
    const found = pageData?.posts.find((p) => p.id === postId)
    if (found) return found
  }
  return null
}

export function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const queryClient = useQueryClient()
  const postId = Number(id)

  const { updatePostMutation, deletePostMutation } = usePostMutations()

  const cachedPost = findCachedPost(queryClient, postId)

  const {
    data: post,
    isLoading,
    error,
  } = useQuery({
    queryKey: queryKeys.post(postId),
    queryFn: () => fetchPostById(postId),
    enabled: Number.isFinite(postId) && postId > 0 && cachedPost === null,
    initialData: cachedPost ?? undefined,
  })

  const handleBack = () => {
    const fromPage = searchParams.get('fromPage')
    navigate(fromPage && fromPage !== '1' ? `/?page=${fromPage}` : '/')
  }

  const handleUpdate = async (id: number, data: CreatePostInput) => {
    await updatePostMutation.mutateAsync({ id, data })
  }

  const handleDelete = async (id: number) => {
    await deletePostMutation.mutateAsync(id)
    navigate('/')
  }

  if (!Number.isFinite(postId) || postId <= 0) {
    return <p className="status error">Bài viết không hợp lệ</p>
  }

  if (isLoading) return <p className="status">Đang tải bài viết…</p>

  if (error) {
    return (
      <p className="status error">
        {error instanceof Error ? error.message : 'Load failed'}
      </p>
    )
  }

  if (!post) {
    return (
      <>
        <p className="status error">Không tìm thấy bài viết</p>
        <button type="button" className="back-btn" onClick={handleBack}>
          ← Quay lại danh sách
        </button>
      </>
    )
  }

  return (
    <PostDetail
      post={post}
      onBack={handleBack}
      onUpdate={handleUpdate}
      onDelete={handleDelete}
    />
  )
}
