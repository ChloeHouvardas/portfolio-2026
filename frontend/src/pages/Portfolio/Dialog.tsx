import { useEffect, useRef, type ReactNode } from 'react'

interface DialogProps {
  labelledBy: string
  className?: string
  onClose: () => void
  children: ReactNode
}

/** Native modal: focus trap, Escape and focus return come from the browser. */
export default function Dialog({ labelledBy, className = '', onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className={`portfolio-dialog ${className}`}
      aria-labelledby={labelledBy}
      onClose={(e) => {
        // Ignore the close StrictMode triggers between its two mounts.
        if (e.target === e.currentTarget && !e.currentTarget.open) onClose()
      }}
      onClick={(e) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <div className="portfolio-dialog-inner">
        <button
          type="button"
          className="portfolio-dialog-close"
          onClick={() => ref.current?.close()}
        >
          Close
        </button>
        {children}
      </div>
    </dialog>
  )
}
