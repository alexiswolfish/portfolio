import Image from '../../components/Image'
import { assetUrl } from '../../lib/assets'
import styles from './Dollz.module.css'

// Looks live on R2 at /looks/0001.png … /looks/0059.png.
// Dates are placeholders ("for now") in DD.MM.YYYY format.
const IMAGE_COUNT = 59
const PLACEHOLDER_DATE = '12.04.2006'

const looks = Array.from({ length: IMAGE_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(4, '0')
  return {
    src: assetUrl(`looks/${n}.png`),
    date: PLACEHOLDER_DATE,
  }
})

export default function Dollz() {
  return (
    <main className={styles.app}>
      <ol className={styles.track}>
        {looks.map(({ src, date }, i) => (
          <li key={i} className={styles.look}>
            <Image src={src} alt="" className={styles.image} />
            <time className={styles.date}>{date}</time>
          </li>
        ))}
      </ol>
    </main>
  )
}
