import { z } from 'zod'

const EnvSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.url().default('http://localhost:5173'),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//, { error: 'MONGODB_URI phải bắt đầu bằng mongodb:// hoặc mongodb+srv://' }),

  FIREBASE_PROJECT_ID: z.string().min(1),
  FIREBASE_CLIENT_EMAIL: z.email(),
  // Trong .env private key có "\n" dạng chữ → đổi lại thành xuống dòng thật.
  FIREBASE_PRIVATE_KEY: z
    .string()
    .min(1)
    .transform((key) => key.replace(/\\n/g, '\n')),

  PUSHER_APP_ID: z.string().min(1),
  PUSHER_KEY: z.string().min(1),
  PUSHER_SECRET: z.string().min(1),
  PUSHER_CLUSTER: z.string().min(1),

  CLOUDINARY_CLOUD_NAME: z.string().min(1),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1),
  CLOUDINARY_UPLOAD_FOLDER: z
    .string()
    .regex(/^[\w-]+(\/[\w-]+)*$/, { error: 'Folder chỉ gồm chữ, số, _, - và dấu /' })
    .default('lab6/evidence'),
})

const result = EnvSchema.safeParse(process.env)
if (!result.success) {
  // Chỉ in tên biến lỗi, không in giá trị (tránh lộ secret ra log).
  const problems = result.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`).join('\n')
  throw new Error(`Cấu hình env của apps/api không hợp lệ:\n${problems}`)
}

export const env = result.data
export type Env = typeof env
