import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './OldHome.module.css'

const NAV_LINKS = [
  { to: '/old/work',    label: 'Work' },
  { to: '/old/about',   label: 'About' },
  { to: '/old/contact', label: 'Please Do Not Contact Me' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <div className={styles.page}>

      {/* Desktop / tablet nav */}
      <nav className={styles.nav}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} className={`type-caps ${styles.navLink}`}>{label}</NavLink>
        ))}
      </nav>

      {/* Mobile hamburger button */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>

      {/* Full-screen mobile menu */}
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <button className={styles.closeBtn} onClick={close} aria-label="Close menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <line x1="1" y1="1" x2="19" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="19" y1="1" x2="1" y2="19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        <nav className={styles.overlayNav}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} className={`type-caps ${styles.overlayLink}`} onClick={close}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <main className={styles.main}>
        <p className={`type-caps ${styles.tagline}`}>Smoulder to burn.</p>
        <h1 className={`type-heroGothic ${styles.name}`}>Alexandra<br />Wolfe</h1>
      </main>

    </div>
  )
}
