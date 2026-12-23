import React, { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import th from './content/th'
import en from './content/en'
import { TOPIC_IDS, WORK_LINKS } from './content/site'
import logo from './assets/logo-mark.png'
import racewalk from './assets/work-racewalk.webp'
import { LiveGem, StillGem } from './components/Gem'
import Contact from './components/Contact'
import Dialog from './components/Dialog'

const LANGUAGES = { th, en }
const STAGES = [0, 0.42, 0.68, 1]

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
  const [menu, setMenu] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [topic, setTopic] = useState('new')
  const t = LANGUAGES[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
  }, [language, t])

  const choose = (next) => {
    setLanguage(next)
    try { localStorage.setItem('solinex-language', next) } catch { /* private mode */ }
  }

  const links = ['services', 'process', 'work', 'about']

  return (
    <>
      <header className="bar">
        <div className="wrap bar-row">
          <a className="brand" href="#top"><img src={logo} alt="" width="36" height="32" />Solinex</a>
          <nav className={menu ? 'nav is-open' : 'nav'} id="nav" aria-label={t.nav.menu}>
            {links.map((id) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{t.nav[id]}</a>)}
            <a className="nav-contact" href="#contact" onClick={() => setMenu(false)}>{t.nav.contact}</a>
          </nav>
          <div className="language" role="group" aria-label="Language / ภาษา">
            <button type="button" aria-pressed={language === 'th'} onClick={() => choose('th')} lang="th">ไทย</button>
            <button type="button" aria-pressed={language === 'en'} onClick={() => choose('en')} lang="en">EN</button>
          </div>
          <button type="button" className="icon-button menu-button" aria-expanded={menu} aria-controls="nav" aria-label={menu ? t.nav.close : t.nav.menu} onClick={() => setMenu(!menu)}>
            {menu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1>{t.hero.heading.map((line) => <span key={line}>{line}</span>)}</h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="actions">
                <a className="button button-ink" href="#contact">{t.hero.primary}</a>
                <a className="button button-line" href="#work">{t.hero.secondary}</a>
              </div>
            </div>
            <LiveGem label={t.hero.gem} />
          </div>
        </section>

        <section id="services" className="services">
          <div className="wrap">
            <h2>{t.services.heading}</h2>
            <ul className="service-list">
              {TOPIC_IDS.map((id) => (
                <li key={id}>
                  <h3>{t.services.items[id].title}</h3>
                  <p>{t.services.items[id].body}</p>
                  <a href="#contact" onClick={() => setTopic(id)} aria-label={`${t.services.pick}: ${t.services.items[id].title}`}>{t.services.pick}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="process">
          <div className="wrap">
            <h2>{t.process.heading}</h2>
            <ol className="steps">
              {t.process.steps.map((step, i) => (
                <li key={i}>
                  <StillGem assembled={STAGES[i]} />
                  <div>
                    <h3>{i + 1}. {step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="work" className="work">
          <div className="wrap">
            <h2>{t.work.heading}</h2>
            <article className="work-main">
              <a href={WORK_LINKS.racewalk} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={racewalk} alt={t.work.racewalk.alt} width="1148" height="352" loading="lazy" />
              </a>
              <div className="work-text">
                <h3>{t.work.racewalk.title}</h3>
                <p>{t.work.racewalk.body}</p>
                <a href={WORK_LINKS.racewalk} target="_blank" rel="noreferrer">{t.work.racewalk.link}<ArrowUpRight size={18} aria-hidden="true" /></a>
              </div>
            </article>
            <article className="work-text work-second">
              <h3>{t.work.wealth.title}</h3>
              <p>{t.work.wealth.body}</p>
            </article>
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap">
            <h2>{t.about.heading}</h2>
            <p>{t.about.body}</p>
          </div>
        </section>

        <Contact t={t} language={language} topic={topic} onTopic={setTopic} />
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <p><strong>Solinex</strong> {t.footer.tagline}</p>
          <div>
            <button type="button" onClick={() => setDialog('privacy')}>{t.footer.privacy}</button>
            <button type="button" onClick={() => setDialog('terms')}>{t.footer.terms}</button>
          </div>
        </div>
      </footer>

      {dialog && (
        <Dialog
          key={dialog}
          title={t.footer[dialog]}
          sections={t.dialog[dialog]}
          note={t.dialog.updated}
          closeLabel={t.dialog.close}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  )
}
