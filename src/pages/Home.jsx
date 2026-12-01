import { useRef } from 'react'
import styles from './Home.module.css'

const NAV_LINKS = ['Home', 'About', 'Work', 'Eau de Parfums']

export default function Home() {
  const imageStageRef = useRef(null)

  function handlePointerMove(event) {
    const stage = imageStageRef.current
    if (!stage) return

    const bounds = stage.getBoundingClientRect()
    const pointerX = (event.clientX - bounds.left) / bounds.width - 0.5
    const pointerY = (event.clientY - bounds.top) / bounds.height - 0.5

    stage.style.setProperty('--mouse-x', pointerX.toFixed(3))
    stage.style.setProperty('--mouse-y', pointerY.toFixed(3))
  }

  function resetImage() {
    const stage = imageStageRef.current
    if (!stage) return

    stage.style.setProperty('--mouse-x', '0')
    stage.style.setProperty('--mouse-y', '0')
  }

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <nav aria-label="Main navigation" className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <a key={link} className={`type-editorial ${styles.navLink}`} href="#about">
              {link}
            </a>
          ))}
        </nav>
      </header>

      <main className={styles.main}>
        <section className={styles.composition} aria-label="About">
          <figure
            ref={imageStageRef}
            className={styles.imageStage}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetImage}
          >
            <img
              className={styles.hansel}
              src={`${import.meta.env.BASE_URL}images/hansel.png`}
              alt="Hansel with angel wings"
            />
          </figure>

          <article id="about" className={`type-brutalist ${styles.copy}`}>
            <p>
              Hello I&apos;m Alex and I have the misfortune in 2026 of being a kind of sick at computers.
            </p>
            <p>
              I came to San Francisco to seek my fortune and now I&apos;m trapped because those things were everyone I like lives. Also I can&apos;t leave New York I guess but the time and I&apos;m not as hot when I sweat.
            </p>
            <p>
              San Francisco is also kind of heartbreakingly beautiful, I remember coming across the Bay Bridge for the first time without a plan or the brink of death and waters waters into a city where the sky touches the sea and I don&apos;t think I could stay and seek sanctuary for my small insignificant life here and thus I have planted roots.
            </p>
            <p>
              Lately I&apos;ve been thinking of ceremony, rituals, holy places.
            </p>
            <p>
              What it means to soak in the divine. I have been feeling adrift and long to seek the solace of pilgrimage. To be able to tread soft moss covered stairs and lay by the skin of an orange on a holy shrine. To spin thrice and have a candle lady flick water on me and find peace and be finally absolved.
            </p>
            <p>
              I&apos;ve been making some art about that.
            </p>
          </article>
        </section>
      </main>

      <footer className={`type-editorial ${styles.footer}`}>
        This heaven.computer is consecrated by Alex Wolfe in both blood and grim accord.
      </footer>
    </article>
  )
}
