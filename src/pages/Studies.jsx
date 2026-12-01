import { Link } from 'react-router-dom'
import styles from './Studies.module.css'

// Mini-app studies live at /code/* and style themselves.
const STUDIES = [
  { path: '/holy-places', title: 'Holy Places' },
  { path: '/dollz',       title: 'Dollz' },
]

export default function Studies() {
  return (
    <main className={styles.main}>
      <h1 className="type-caps">Studies</h1>
      <ul className={styles.list}>
        {STUDIES.map(({ path, title }) => (
          <li key={path}>
            <Link to={path} className={styles.item}>{title}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
