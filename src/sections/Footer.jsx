import React, { useState } from 'react'
import Dialog from '../components/Dialog'
import Facets from '../components/Facets'

export default function Footer({ t }) {
  const [dialog, setDialog] = useState(null)
  return (
    <footer className="footer">
      <Facets tone="sun" />
      <div className="wrap footer-row">
        <p><strong>Solinex</strong> {t.footer.tagline}</p>
        <div>
          <button type="button" onClick={() => setDialog('privacy')}>{t.footer.privacy}</button>
          <button type="button" onClick={() => setDialog('terms')}>{t.footer.terms}</button>
        </div>
      </div>
      {dialog && (
        <Dialog
          title={t.footer[dialog]}
          sections={t.dialog[dialog]}
          note={t.dialog.updated}
          closeLabel={t.dialog.close}
          onClose={() => setDialog(null)}
        />
      )}
    </footer>
  )
}
