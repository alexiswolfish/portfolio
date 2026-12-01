import { NavLink } from 'react-router-dom'
import styles from './About.module.css'

const NAV_LINKS = [
  { to: '/old/work',    label: 'Work' },
  { to: '/old/about',   label: 'About' },
  { to: '/old/contact', label: 'Please Do Not Contact Me' },
]

const photoSrc = 'http://localhost:3845/assets/3bebd6250624a04144502b0482eaffb29b0b7a6c.png'

export default function About() {
  return (
    <div className={styles.page}>

      <nav className={styles.nav}>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} className={`type-caps ${styles.navLink}`}>{label}</NavLink>
        ))}
      </nav>

      <h1 className={`type-heroGothic ${styles.name}`}>Alexandra<br />Wolfe</h1>

      <div className={styles.content}>

        <div className={styles.photoCol}>
          <img src={photoSrc} alt="Alexandra Wolfe" className={styles.photo} />
          <p className={`type-mono ${styles.caption}`}>
            You may seek + consume me elsewhere on the internet if you must.<br />
            <br />
            Though I will be sad to see you go.
          </p>
        </div>

        <div className={styles.bioCol}>
          <div className={`type-body ${styles.bio}`}>
            <p>Alex is an Engineer + a multi media Artist based in San Francisco, California.</p>
            <p>She has led product engineering teams at Coinbase and Medium, wrote code + designed for Pierre Computer Company, and cut her teeth at Pivotal Labs.</p>
            <p>She studied the science of computing at Carnegie Mellon, and learned how to execute a concept in the medium it was best suited for at their Fine Art program.</p>
            <p>Her personal work involves finding magic in the mundane, joy in the internet, and the mythology left in your wake of a path well carved through the world.</p>
          </div>
        </div>

      </div>

    </div>
  )
}
