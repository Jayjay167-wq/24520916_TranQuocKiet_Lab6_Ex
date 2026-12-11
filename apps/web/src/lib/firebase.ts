import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type Auth,
  type User,
} from 'firebase/auth'
import { z } from 'zod'

// Validate env lúc khởi động: thiếu biến thì báo rõ thay vì lỗi mơ hồ của Firebase.
const FirebaseEnvSchema = z.object({
  VITE_FIREBASE_API_KEY: z.string().min(1),
  VITE_FIREBASE_AUTH_DOMAIN: z.string().min(1),
  VITE_FIREBASE_PROJECT_ID: z.string().min(1),
  VITE_FIREBASE_APP_ID: z.string().min(1),
})

const envResult = FirebaseEnvSchema.safeParse(import.meta.env)
if (!envResult.success) {
  const missing = envResult.error.issues.map((issue) => issue.path.join('.')).join(', ')
  throw new Error(`Thiếu cấu hình Firebase trong apps/web/.env.local: ${missing}`)
}
const env = envResult.data

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

// getApps() tránh lỗi "duplicate-app" khi Vite HMR chạy lại module này.
export const firebaseApp: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
export const auth: Auth = getAuth(firebaseApp)

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password)
  return credential.user
}

export async function registerWithEmail(email: string, password: string, username: string): Promise<User> {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(credential.user, { displayName: username })
  return credential.user
}

export function logout(): Promise<void> {
  return signOut(auth)
}
