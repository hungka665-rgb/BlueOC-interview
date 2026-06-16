import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'

export function BlogLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isCreate = location.pathname === '/posts/new'

  return (
    <div className="blog">
      <header className="blog-header">
        <div className="blog-header-inner">
          <Link to="/" className="blog-brand">
            <div>
              <strong>BlueOC Blog</strong>
              <span>Chia sẻ &amp; khám phá</span>
            </div>
          </Link>
          {!isHome && !isCreate && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate(-1)}
            >
              ← Quay lại
            </button>
          )}
        </div>
      </header>

      <main className="blog-main">
        <Outlet />
      </main>

      <footer className="blog-footer">
        <p>Powered by JSONPlaceholder</p>
      </footer>
    </div>
  )
}
