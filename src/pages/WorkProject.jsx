import { useParams, Link } from 'react-router-dom'
import styles from './WorkProject.module.css'

export default function WorkProject() {
  const { slug } = useParams()

  return (
    <article className={styles.article}>
      <Link to="/work" className={styles.back}>← Work</Link>
      <h1 className="type-caps">{slug}</h1>
      <p>Project page skeleton — gallery + writeup goes here.</p>
    </article>
  )
}
