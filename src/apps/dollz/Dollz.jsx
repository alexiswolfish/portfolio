import styles from './Dollz.module.css'

// Outline cutouts live in public/images/dollz/ as 0001.png … 0059.png.
// Dates are placeholders ("for now") in DD.MM.YYYY format — swap to real
// posted dates when available.
const IMAGE_COUNT = 59
const PLACEHOLDER_DATE = '12.04.2006'

const looks = Array.from({ length: IMAGE_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(4, '0')
  return {
    src: `${import.meta.env.BASE_URL}images/dollz/${n}.png`,
    date: PLACEHOLDER_DATE,
  }
})

export default function Dollz() {
  return (
    <main className={styles.app}>
      <ol className={styles.track}>
        {looks.map(({ src, date }, i) => (
          <li key={i} className={styles.look}>
            <img
              src={src}
              alt=""
              loading="lazy"
              className={styles.image}
            />
            <time className={styles.date}>{date}</time>
          </li>
        ))}
      </ol>
    </main>
  )
}
