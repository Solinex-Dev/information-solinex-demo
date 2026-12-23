import React, { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import th from './content/th'
import en from './content/en'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Process from './sections/Process'
import Work from './sections/Work'
import Reviews from './sections/Reviews'
import About from './sections/About'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

const LANGUAGES = { th, en }

const savedLanguage = () => {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked in LANGUAGES) return asked
  try {
    const saved = localStorage.getItem('solinex-language')
    return saved in LANGUAGES ? saved : 'th'
  } catch {
    return 'th'
  }
}

export default function App() {
  const [language, setLanguage] = useState(savedLanguage)
  const [service, setService] = useState('new')
  const t = LANGUAGES[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
  }, [language, t])

  const chooseLanguage = (next) => {
    try { localStorage.setItem('solinex-language', next) } catch { /* private mode */ }
    // Cross-fade the page where the browser can; otherwise just switch.
    if (document.startViewTransition) document.startViewTransition(() => flushSync(() => setLanguage(next)))
    else setLanguage(next)
  }

  return (
    <>
      <Header t={t} language={language} onLanguage={chooseLanguage} />
      <main id="top">
        <Hero t={t} />
        <Services t={t} onPick={setService} />
        <Process t={t} />
        <Work t={t} />
        <Reviews t={t} />
        <About t={t} />
        <Contact t={t} language={language} service={service} onService={setService} />
      </main>
      <Footer t={t} />
    </>
  )
}
