import { useState } from 'react'
import { AuthDialog } from './components/AuthDialog.tsx'
import { EvidenceUploadForm } from './components/EvidenceUploadForm.tsx'
import { PostStream } from './components/PostStream.tsx'
import { StoriesStrip } from './components/StoriesStrip.tsx'
import { MOCK_POSTS, MOCK_STORIES } from './data/mockFeed.ts'
import { useAuthUser } from './hooks/useAuthUser.ts'
import { logout } from './lib/firebase.ts'

export default function App() {
  const authState = useAuthUser()
  const [authDialogOpen, setAuthDialogOpen] = useState(false)

  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <h1>Evidence Feed</h1>
          <div className="auth-status">
            {authState.status === 'loading' && <span aria-live="polite">Đang kiểm tra đăng nhập…</span>}
            {authState.status === 'signed-out' && (
              <button type="button" className="btn-primary" onClick={() => setAuthDialogOpen(true)}>
                Đăng nhập
              </button>
            )}
            {authState.status === 'signed-in' && (
              <>
                <span className="auth-greeting">Xin chào, {authState.user.displayName ?? authState.user.email}</span>
                <button type="button" onClick={() => void logout()}>
                  Đăng xuất
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="app-main">
        <StoriesStrip stories={MOCK_STORIES} />
        <EvidenceUploadForm canPost={authState.status === 'signed-in'} />
        <PostStream posts={MOCK_POSTS} />
      </main>
      <AuthDialog open={authDialogOpen} onClose={() => setAuthDialogOpen(false)} />
    </>
  )
}
