import styles from './WideLayout.module.css'

// Good for photo essays, visual posts, full-width content
export default function WideLayout({ children, frontmatter = {} }) {
  return (
    <article className={styles.article}>
      {frontmatter.title && (
        <header className={styles.header}>
          <h1>{frontmatter.title}</h1>
          {frontmatter.date && (
            <time className={styles.date}>{frontmatter.date}</time>
          )}
        </header>
      )}
      <div className={styles.content}>
        {children}
      </div>
    </article>
  )
}
