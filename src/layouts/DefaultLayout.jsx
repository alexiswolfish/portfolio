import styles from './DefaultLayout.module.css'

export default function DefaultLayout({ children, frontmatter = {} }) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <h1>{frontmatter.title}</h1>
        {frontmatter.date && (
          <time className={styles.date}>{frontmatter.date}</time>
        )}
        {frontmatter.description && (
          <p className={styles.description}>{frontmatter.description}</p>
        )}
      </header>
      <div className={styles.content}>
        {children}
      </div>
    </article>
  )
}
