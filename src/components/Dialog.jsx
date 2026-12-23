import React, { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function Dialog({ title, sections, note, closeLabel, onClose }) {
  const ref = useRef(null)
  useEffect(() => { ref.current.showModal() }, [])
  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={() => setTimeout(onClose, 300)}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}
    >
      <div className="dialog-body">
        <div className="dialog-head">
          <h2 id="dialog-title">{title}</h2>
          <button type="button" className="icon-button" onClick={() => ref.current.close()} aria-label={closeLabel}><X size={22} /></button>
        </div>
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </section>
        ))}
        <p className="dialog-note">{note}</p>
      </div>
    </dialog>
  )
}
