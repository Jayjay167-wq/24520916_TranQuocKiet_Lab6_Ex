import { useId, useState, type FormEvent } from 'react'

type EvidenceUploadFormProps = {
  canPost: boolean
}

/** Shell của form đăng bằng chứng. Upload thật (signed Cloudinary) nối ở EX2-T3. */
export function EvidenceUploadForm({ canPost }: EvidenceUploadFormProps) {
  const baseId = useId()
  const ids = {
    heading: `${baseId}-heading`,
    caption: `${baseId}-caption`,
    file: `${baseId}-file`,
    fileHint: `${baseId}-file-hint`,
  }
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(
      canPost
        ? 'Upload media sẽ được nối ở EX2-T3.'
        : 'Bạn cần đăng nhập để đăng bằng chứng.',
    )
  }

  return (
    <section className="card upload-form" aria-labelledby={ids.heading}>
      <h2 id={ids.heading}>Đăng bằng chứng</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor={ids.caption}>Mô tả</label>
          <textarea id={ids.caption} name="caption" rows={3} maxLength={2200} />
        </div>
        <div className="field">
          <label htmlFor={ids.file}>Ảnh bằng chứng</label>
          <input
            id={ids.file}
            name="media"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-describedby={ids.fileHint}
          />
          <p id={ids.fileHint} className="muted">
            JPEG, PNG hoặc WebP, tối đa 5MB.
          </p>
        </div>
        <button type="submit" className="btn-primary">
          Đăng
        </button>
        <p role="status" className="muted">
          {status}
        </p>
      </form>
    </section>
  )
}
