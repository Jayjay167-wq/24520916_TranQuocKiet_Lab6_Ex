import { useState } from 'react'
import { AuthDialog } from './components/AuthDialog.tsx'
import { useAuthUser } from './hooks/useAuthUser.ts'
import { logout } from './lib/firebase.ts'

export default function App() {
  const authState = useAuthUser()
  const [authDialogOpen, setAuthDialogOpen] = useState(false)

  return (
    <>
      <header className="app-header">
        <h1>Evidence Feed</h1>
        <div className="auth-status">
          {authState.status === 'loading' && <span aria-live="polite">Đang kiểm tra đăng nhập…</span>}
          {authState.status === 'signed-out' && (
            <button type="button" onClick={() => setAuthDialogOpen(true)}>
              Đăng nhập
            </button>
          )}
          {authState.status === 'signed-in' && (
            <>
              <span>Xin chào, {authState.user.displayName ?? authState.user.email}</span>
              <button type="button" onClick={() => void logout()}>
                Đăng xuất
              </button>
            </>
          )}
        </div>
      </header>
      <main className="app-main">
        <p>Feed sẽ được dựng ở EX1-T3.</p>
      </main>
      <AuthDialog open={authDialogOpen} onClose={() => setAuthDialogOpen(false)} />
    </>
  )
}
