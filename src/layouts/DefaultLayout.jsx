import styles from './DefaultLayout.module.css'

export default function DefaultLayout({ children, frontmatter = {} }) {
  return (
    <article className={`blog--body ${styles.article}`}>
      <header className={styles.header}>
        {frontmatter.title && (
          <h1 className="blog--hero">{frontmatter.title}</h1>
        )}
        {frontmatter.date && (
          <time className={`blog--caption ${styles.meta}`}>{frontmatter.date}</time>
        )}
        {frontmatter.description && (
          <p className={`blog--caption ${styles.description}`}>{frontmatter.description}</p>
        )}
      </header>
      <div className={styles.content}>{children}</div>
    </article>
  )
}
