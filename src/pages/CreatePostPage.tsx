import { useNavigate } from 'react-router-dom'
import { PostForm } from '../components/PostForm'
import { usePostMutations } from '../hooks/usePostMutations'
import type { CreatePostInput } from '../types/post'

export function CreatePostPage() {
  const navigate = useNavigate()
  const { createPostMutation } = usePostMutations()

  const handleCreate = async (data: CreatePostInput) => {
    const created = await createPostMutation.mutateAsync(data)
    navigate(`/post-detail/${created.id}`)
  }

  return (
    <PostForm
      submitLabel="Tạo bài viết"
      onSubmit={handleCreate}
      onCancel={() => navigate('/')}
    />
  )
}
