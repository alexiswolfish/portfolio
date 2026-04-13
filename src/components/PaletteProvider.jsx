import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getPaletteForRoute } from '../styles/palettes'

function applyPalette(palette) {
  const root = document.documentElement
  root.style.setProperty('--color-background',     palette.background)
  root.style.setProperty('--color-text-primary',   palette.textPrimary)
  root.style.setProperty('--color-text-accent',    palette.textAccent)
  root.style.setProperty('--color-text-decoration',palette.textDecoration)
  root.style.setProperty('--color-text-default',   palette.textDefault)
}

export default function PaletteProvider({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    applyPalette(getPaletteForRoute(pathname))
  }, [pathname])

  return children
}
