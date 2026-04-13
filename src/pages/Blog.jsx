import { Link } from 'react-router-dom'
import styles from './Blog.module.css'

const allPosts = import.meta.glob('../posts/*.mdx', { eager: true })

const posts = Object.entries(allPosts)
  .map(([path, mod]) => {
    const slug = path.replace('../posts/', '').replace('.mdx', '')
    return { slug, ...mod.frontmatter }
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export default function Blog() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Blog</h1>
      <ul className={styles.list}>
        {posts.map(post => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`} className={styles.post}>
              <span className={styles.postTitle}>{post.title}</span>
              {post.date && <time className={styles.postDate}>{post.date}</time>}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
