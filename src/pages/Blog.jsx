import { Link } from 'react-router-dom'
import styles from './Blog.module.css'

const allPosts = import.meta.glob('../posts/*.mdx', { eager: true })

// DD.MM.YYYY to match the Dollz date format.
function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const dd = String(d.getUTCDate()).padStart(2, '0')
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
  const yyyy = d.getUTCFullYear()
  return `${dd}.${mm}.${yyyy}`
}

const posts = Object.entries(allPosts)
  .map(([path, mod]) => {
    const slug = path.replace('../posts/', '').replace('.mdx', '')
    return { slug, ...mod.frontmatter }
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export default function Blog() {
  return (
    <main className={styles.main}>
      <h1 className={`blog--caps ${styles.title}`}>Writing</h1>
      <ul className={styles.list}>
        {posts.map(post => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`} className={styles.post}>
              <time className={`blog--caps ${styles.date}`}>{formatDate(post.date)}</time>
              <span className="blog--h3">{post.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
