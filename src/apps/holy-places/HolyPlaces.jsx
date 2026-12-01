import { useState } from 'react'
import styles from './HolyPlaces.module.css'

// Standalone text-adventure. Mono type system lives in typography.css
// under .code--body / .code--caps — not the global palette.
export default function HolyPlaces() {
  const [entered, setEntered] = useState(false)

  return (
    <main className={styles.app}>
      <div className={styles.center}>
        <p className="code--body">A weird wind blows.</p>
        {!entered && (
          <button
            type="button"
            className={`code--caps ${styles.button}`}
            onClick={() => setEntered(true)}
          >
            Enter
          </button>
        )}
      </div>
    </main>
  )
}
