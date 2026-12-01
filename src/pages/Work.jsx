import { Link } from 'react-router-dom'
import styles from './Work.module.css'

const PROJECTS = [
  { slug: 'coven',          title: 'Coven' },
  { slug: 'union-giraffic', title: 'Union Giraffic' },
  { slug: 'darumajo',       title: 'Darumajo' },
  { slug: 'cocomelt',       title: 'Cocomelt' },
]

export default function Work() {
  return (
    <main className={styles.main}>
      <h1 className="blog--caps">Work</h1>
      <ul className={styles.list}>
        {PROJECTS.map(({ slug, title }) => (
          <li key={slug}>
            <Link to={`/work/${slug}`} className={`blog--h3 ${styles.item}`}>
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
