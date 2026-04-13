import { NavLink } from 'react-router-dom'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.brand}>Your Name</NavLink>
      <ul className={styles.links}>
        <li>
          <NavLink to="/blog" className={({ isActive }) => isActive ? styles.active : ''}>
            Blog
          </NavLink>
        </li>
        <li>
          <NavLink to="/photos" className={({ isActive }) => isActive ? styles.active : ''}>
            Photos
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
