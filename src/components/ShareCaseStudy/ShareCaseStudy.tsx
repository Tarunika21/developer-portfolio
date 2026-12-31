import { useState } from 'react'
import './ShareCaseStudy.css'

export default function ShareCaseStudy({ path }: { path: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const [shareUrl, setShareUrl] = useState('')

  const copyLink = async () => {
    const url = new URL(window.location.href)
    if (import.meta.env.DEV) {
      url.hash = path.slice(1)
    } else {
      url.pathname = path.slice(1)
      url.search = ''
      url.hash = ''
    }
    setShareUrl(url.href)
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(url.href)
      setStatus('copied')
    } catch {
      setStatus('manual')
    }
  }

  return (
    <div className="case-share">
      <button type="button" onClick={copyLink}>{status === 'copied' ? 'Link copied ✓' : 'Copy case study link'}</button>
      {status === 'copied' && <span className="case-share-status" role="status">Case study URL copied.</span>}
      {status === 'manual' && <label>Copy this URL<input readOnly value={shareUrl} onFocus={event => event.currentTarget.select()} /></label>}
    </div>
  )
}
