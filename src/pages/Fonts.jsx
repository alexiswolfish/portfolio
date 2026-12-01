import { useState, useEffect } from 'react'
import { palettes } from '../styles/palettes'
import styles from './Fonts.module.css'

const paletteKeys = Object.keys(palettes)

function applyPalette(palette) {
  const root = document.documentElement
  root.style.setProperty('--color-background',      palette.background)
  root.style.setProperty('--color-text-primary',    palette.textPrimary)
  root.style.setProperty('--color-text-accent',     palette.textAccent)
  root.style.setProperty('--color-text-decoration', palette.textDecoration)
  root.style.setProperty('--color-text-default',    palette.textDefault)
}

export default function Fonts() {
  const [selected, setSelected] = useState('home')

  useEffect(() => {
    applyPalette(palettes[selected])
  }, [selected])

  function randomize() {
    const others = paletteKeys.filter(k => k !== selected)
    setSelected(others[Math.floor(Math.random() * others.length)])
  }

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <h1 className={`type-heroGothic ${styles.title}`}>Typography</h1>
        <div className={styles.controls}>
          <select
            className={`type-label ${styles.select}`}
            value={selected}
            onChange={e => setSelected(e.target.value)}
          >
            {paletteKeys.map(key => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
          <button className={`type-caps ${styles.button}`} onClick={randomize}>
            Randomize
          </button>
        </div>
      </header>

      <div className={styles.specimens}>

        <section className={styles.specimen}>
          <p className={`type-caps ${styles.specLabel}`}>.type-heroGothic</p>
          <p className={`type-heroGothic ${styles.specimenPrimary}`}>Alexandra Wolfe</p>
        </section>

        <section className={styles.specimen}>
          <p className={`type-caps ${styles.specLabel}`}>.type-caps</p>
          <p className={`type-caps ${styles.specimenAccent}`}>
            Work&emsp;About&emsp;Please Do Not Contact Me
          </p>
        </section>

        <section className={styles.specimen}>
          <p className={`type-caps ${styles.specLabel}`}>.type-label</p>
          <p className={`type-label ${styles.specimenAccent}`}>
            Former Mercenary For Hire.
          </p>
        </section>

      </div>
    </div>
  )
}
