import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo-mark.png'

const LINKS = ['services', 'process', 'work', 'about']

export default function Header({ t, language, onLanguage }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="bar">
      <div className="wrap bar-row">
        <a className="brand" href="#top"><img src={logo} alt="" width="36" height="32" />Solinex</a>
        <nav className={open ? 'nav is-open' : 'nav'} id="nav" aria-label={t.nav.menu}>
          {LINKS.map((id) => <a key={id} href={`#${id}`} onClick={close}>{t.nav[id]}</a>)}
          <a href="#contact" onClick={close}>{t.nav.contact}</a>
        </nav>
        <div className="language" role="group" aria-label="Language / ภาษา">
          <button type="button" aria-pressed={language === 'th'} onClick={() => onLanguage('th')} lang="th">ไทย</button>
          <button type="button" aria-pressed={language === 'en'} onClick={() => onLanguage('en')} lang="en">EN</button>
        </div>
        <button type="button" className="icon-button menu-button" aria-expanded={open} aria-controls="nav" aria-label={open ? t.nav.close : t.nav.menu} onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
