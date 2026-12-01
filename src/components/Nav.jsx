import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'

const LINKS = [
  { to: '/about',  label: 'About' },
  { to: '/work',   label: 'Work' },
  { to: '/code',   label: 'Studies' },
  { to: '/blog',   label: 'Writing' },
  { to: '/scent',  label: 'Scent' },
]

export default function Nav() {
  return (
    <nav className={`type-caps ${styles.nav}`}>
      <NavLink to="/" className={styles.brand}>Alex Wolfe</NavLink>
      <ul className={styles.links}>
        {LINKS.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) => isActive ? styles.active : ''}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
