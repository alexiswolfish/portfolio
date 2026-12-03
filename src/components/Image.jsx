import { useState } from 'react'
import styles from './Image.module.css'

/**
 * Image — portfolio-wide image loader.
 *
 * Two render modes, chosen automatically:
 *
 * 1. Intrinsic (default): renders a bare <img> that fades in on load.
 *    The image's natural dimensions drive layout. Use when the caller
 *    controls sizing via CSS (e.g. Dollz: height 60vh, width auto).
 *
 * 2. Reserved: if `aspectRatio` or `placeholder` is provided, wraps the
 *    image in a container that reserves layout space and optionally
 *    shows a blurred placeholder behind until the full image loads.
 *    Use for galleries where layout shift matters.
 *
 * Props:
 *   src          full image URL (required)
 *   alt          '' for decorative
 *   placeholder  small image / data URI shown + blurred until src loads
 *   aspectRatio  number or CSS string (e.g. 1.5 or '3 / 2')
 *   className    applied to the outer element in both modes
 */
export default function Image({
  src,
  alt = '',
  placeholder,
  aspectRatio,
  className = '',
  ...rest
}) {
  const [loaded, setLoaded] = useState(false)
  const reserved = Boolean(aspectRatio || placeholder)

  if (!reserved) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        data-loaded={loaded}
        className={`${styles.intrinsic} ${className}`}
        {...rest}
      />
    )
  }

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
        onLoad={() => setLoaded(true)}
        className={styles.full}
        {...rest}
      />
    </div>
  )
}
