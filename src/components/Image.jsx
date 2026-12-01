import { useState } from 'react'
import styles from './Image.module.css'

/**
 * Image — portfolio-wide image loader with blur-up placeholder.
 *
 * Props:
 *   src          full-resolution image URL (required)
 *   alt          accessible description (required; '' for decorative)
 *   placeholder  tiny image / data URI shown + blurred until `src` loads
 *   aspectRatio  CSS aspect-ratio (number or string) to reserve layout space
 *   sizes        passthrough for <img sizes> when we add srcset
 *   className    extra class on the outer wrapper
 *
 * Open question (see implementation discussion): where does `placeholder`
 * come from? Build-time LQIP generation, blurhash/thumbhash, dominant
 * color, or separate small file. Leaving pluggable for now.
 */
export default function Image({
  src,
  alt = '',
  placeholder,
  aspectRatio,
  sizes,
  className = '',
  ...rest
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`${styles.wrap} ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
      data-loaded={loaded}
    >
      {placeholder && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className={styles.placeholder}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={styles.full}
        {...rest}
      />
    </div>
  )
}
