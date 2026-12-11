# TASK_DECOMPOSITION — Lab 6 Exercises (3 Exercise theo 3 Sprint)

MSSV: 24520916 · Repo: `24520916_TranQuocKiet_Lab6_Ex`
Stack: React 19 + Vite + **TypeScript strict** + Zod v4 · Express 5 + Mongoose 8 · Firebase v10 · Pusher · **Cloudinary signed upload** · MCP Server v2 · AI SDK ToolLoopAgent · Vitest + Playwright

Gộp theo sprint trong slide: **EX1** = Ex 0.1 + 0.2 (Sprint 1) · **EX2** = Ex 1.1 + 1.2 (Sprint 2) · **EX3** = Ex 2.1 + 2.2 + 3.1 (Sprint 3). Ex 3.2 (career data) là phần đọc hiểu, dùng cho defense, không code.

Cấu trúc repo (theo slide 34, rút gọn):
```
apps/web/                    React 19 + TS strict
apps/api/                    Express 5 + Mongoose 8
packages/mcp-audit-server/   MCP v2 + tools
tests/e2e/                   Playwright
AGENTS.md · AI_FAILURE_AUDIT.md · .github/workflows/ci.yml
```

Quy ước: mỗi task = 1 commit (`feat(ex1-t2): ...`). Trước mỗi commit: `git status --short` không được thấy `.env` hay file `.json` key. Lỗi AI → ghi `AI_FAILURE_AUDIT.md` theo 4 phần: prompt · output sai · root cause · fix đã verify.

| ID | Task | Output (file) | Done khi |
|---|---|---|---|
| **EX1 — React 19 createRoot, TS Strict, Auth & Delta Feed (Sprint 1, slide 7–9, 23)** ||||
| EX1-T1 | Scaffold monorepo; `apps/web` Vite react-ts, `strict: true`, `createRoot` trong `main.tsx`; Zod `PostSchema` / `StorySchema` + type infer; `.gitignore`, `.env.example`, script `typecheck` | `apps/web/src/main.tsx`, `apps/web/src/types/post.ts` | `npm run typecheck` 0 lỗi, không có `ReactDOM.render` |
| EX1-T2 | Firebase v10 modular + hook `useAuthUser` (subscribe `onAuthStateChanged` **1 lần**, deps `[]`); modal `<dialog>` login/đăng ký: `useId` + `<label htmlFor>`, form `onSubmit`, Zod validate | `apps/web/src/lib/firebase.ts`, `hooks/useAuthUser.ts`, `components/AuthDialog.tsx` | Gõ phím không làm re-subscribe; không còn `<center>` / input thiếu label |
| EX1-T3 | Feed shell: `StoriesStrip`, `EvidenceUploadForm` (shell), `PostStream` + `EvidencePostCard`; nút Like / Verify / Share là `<button>` có `aria-pressed` + `aria-label`, `key={post._id}` | `apps/web/src/components/*` | Console 0 warning, tab bàn phím qua được mọi nút |
| EX1-T4 | `useSocialFeed`: Pusher channel `posts`, `PostSchema.safeParse`, prepend + dedupe theo `_id`, cleanup `unbind_all` / `unsubscribe` / `disconnect`; Vitest cho reducer dedupe | `apps/web/src/hooks/useSocialFeed.ts` + `.test.ts` | Test: event trùng `_id` không nhân đôi card; payload sai schema bị bỏ |
| **EX2 — Signed Direct Media Upload & Express 5 (Sprint 2, slide 10–12, 24–25)** ||||
| EX2-T1 | `apps/api` Express 5 + TS + Mongoose 8; model `Post` (authorUid, username, caption, mediaUrl, timestamps, index `createdAt: -1`); `GET/POST /api/v2/posts` (Zod body, POST qua `verifyFirebaseToken`); change stream insert → Pusher `posts` / `inserted` | `apps/api/src/models/Post.ts`, `routes/posts.ts`, `middleware/auth.ts`, `changeStream.ts` | Không token → 401; body sai → 400; insert DB → FE nhận realtime |
| EX2-T2 | `POST /api/v2/media/sign`: token guard + Zod (`image/jpeg\|png\|webp`, size ≤ 5MB) → trả **Cloudinary signed params** (timestamp, signature, folder, apiKey, cloudName) | `apps/api/src/routes/media.ts` | Sai MIME / > 5MB → 400; secret chỉ nằm ở server env |
| EX2-T3 | `MediaUpload.tsx`: check 5MB + MIME ở client → xin chữ ký → upload thẳng Cloudinary bằng `FormData` native + `XMLHttpRequest` có **progress bar** → `POST /posts` với URL CDN | `apps/web/src/components/MediaUpload.tsx` | Upload thấy % chạy; không import `form-data`; post mới hiện ngay |
| EX2-T4 | Hardening: route avatar dùng **multer ≥ 2.3** memory, `limits.fileSize` 5MB + check **magic bytes** (JPEG `FF D8 FF`, PNG `89 50 4E 47`); test Vitest + supertest cho 400 / 401; check bundle không có secret | `apps/api/src/middleware/upload.ts`, `apps/api/src/**/*.test.ts` | File `.exe` đổi đuôi `.png` → 400; `grep` thư mục `dist` không thấy API secret |
| **EX3 — Custom MCP Server v2, QA Agent, AGENTS.md & CI (Sprint 3, slide 13–15, 17, 26–27)** ||||
| EX3-T1 | `packages/mcp-audit-server`: `McpServer` + `registerTool` (v2) + Zod: `check_env_leaks`, `audit_wcag_buttons`; stdio transport, log chỉ ra **stderr**; lỗi trả `isError: true`; có `outputSchema` + `structuredContent` | `packages/mcp-audit-server/src/index.ts`, `src/tools/*.ts` | MCP Inspector gọi được 2 tool; stdout chỉ có JSON-RPC |
| EX3-T2 | Gài lỗi cố ý (1 key giả + 1 `<div onClick>`) → tool phát hiện; chạy **Playwright MCP** `browser_snapshot` lên feed Sprint 1, lưu kết quả | `packages/mcp-audit-server/fixtures/`, `docs/playwright-snapshot.md` | Tool trả đúng lỗi đã gài; snapshot không còn nút thiếu nhãn |
| EX3-T3 | `qaAgent.ts`: ToolLoopAgent dùng 2 tool đọc + `applyPatch`; **giới hạn 15 bước**; `applyPatch` bắt buộc người dùng duyệt | `packages/mcp-audit-server/agent/qaAgent.ts` | Agent dừng ≤ 15 bước; `applyPatch` không tự ghi file khi chưa duyệt |
| EX3-T4 | `AGENTS.md` (stack, lệnh verify, pattern cấm); CI `.github/workflows/ci.yml`: typecheck → lint → Vitest → Playwright (1 test e2e feed); chốt `AI_FAILURE_AUDIT.md` | `AGENTS.md`, `.github/workflows/ci.yml`, `tests/e2e/feed.spec.ts` | GitHub Actions xanh; audit có đủ 4 phần mỗi lỗi |

> ⚠️ Slide ghi API rất mới (`@modelcontextprotocol/server` v2, `isStepCount`, `toolApproval`). Khi cài, kiểm tra tên package / hàm có thật trong phiên bản hiện tại. Lệch slide thì dùng API thật tương đương (vd AI SDK: `stepCountIs(15)`, tool `needsApproval: true`) và **ghi vào AI_FAILURE_AUDIT** — đây là nguồn audit rất tốt.
