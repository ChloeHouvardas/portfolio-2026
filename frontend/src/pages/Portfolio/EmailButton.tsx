import { useEffect, useRef, useState } from 'react'
import { MailIcon } from './ContactIcons'
import Dialog from './Dialog'

// Built at runtime so the real address never appears in the markup.
const REAL_ADDRESS = ['work', '@', 'chloehouvardas', '.', 'com'].join('')
const DISPLAY_ADDRESS = 'work[at]chloehouvardas[dot]com'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for insecure contexts / older Safari.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    // An open modal makes the rest of the page inert, so select inside it.
    ;(document.querySelector('dialog[open]') ?? document.body).appendChild(ta)
    ta.select()
    let ok: boolean
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}

export default function EmailButton() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const onCopy = async () => {
    const ok = await copyText(REAL_ADDRESS)
    setCopied(ok ? 'ok' : 'fail')
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied('idle'), 2000)
  }

  return (
    <>
      <button
        type="button"
        className="portfolio-icon-link"
        aria-label="Email"
        title="Email"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <MailIcon />
      </button>
      {open && (
        <Dialog
          labelledBy="email-title"
          className="portfolio-dialog--email"
          onClose={() => {
            setOpen(false)
            setCopied('idle')
          }}
        >
          <h2 id="email-title">Email</h2>
          <p className="portfolio-email-address">{DISPLAY_ADDRESS}</p>
          <button type="button" className="portfolio-text-button" onClick={onCopy}>
            {copied === 'ok' ? 'Copied!' : copied === 'fail' ? 'Copy failed' : 'Copy address'}
          </button>
          <p className="sr-only" aria-live="polite">
            {copied === 'ok' ? 'Email address copied to clipboard' : ''}
          </p>
        </Dialog>
      )}
    </>
  )
}
