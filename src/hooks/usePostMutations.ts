import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createPost, deletePost, updatePost } from '../api/posts'
import { queryKeys } from '../queryKeys'
import type { CreatePostInput } from '../types/post'

export function usePostMutations() {
  const queryClient = useQueryClient()

  const invalidatePosts = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.postsRoot })
  }

  const createPostMutation = useMutation({
    mutationFn: createPost,
    onSuccess: (created) => {
      queryClient.setQueryData(queryKeys.post(created.id), created)
      invalidatePosts()
    },
  })

  const updatePostMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: CreatePostInput }) =>
      updatePost(id, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.post(updated.id), updated)
      invalidatePosts()
    },
  })

  const deletePostMutation = useMutation({
    mutationFn: (id: number) => deletePost(id),
    onSuccess: (_res, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.post(id) })
      invalidatePosts()
    },
  })

  return { createPostMutation, updatePostMutation, deletePostMutation }
}
