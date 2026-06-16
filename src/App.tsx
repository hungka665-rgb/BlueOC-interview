import { Navigate, Route, Routes } from 'react-router-dom'
import { BlogLayout } from './components/BlogLayout'
import { CreatePostPage } from './pages/CreatePostPage'
import { PostDetailPage } from './pages/PostDetailPage'
import { PostsPage } from './pages/PostsPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<BlogLayout />}>
        <Route index element={<PostsPage />} />
        <Route path="posts/new" element={<CreatePostPage />} />
        <Route path="post-detail/:id" element={<PostDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
