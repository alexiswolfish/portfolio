import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import DefaultLayout from '../layouts/DefaultLayout'
import WideLayout from '../layouts/WideLayout'

const layouts = {
  default: DefaultLayout,
  wide: WideLayout,
}

const posts = import.meta.glob('../posts/*.mdx')

export default function BlogPost() {
  const { slug } = useParams()
  const [mod, setMod] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const loader = posts[`../posts/${slug}.mdx`]
    if (!loader) {
      setNotFound(true)
      return
    }
    loader().then(setMod)
  }, [slug])

  if (notFound) return <p style={{ padding: '3rem 2rem' }}>Post not found.</p>
  if (!mod) return null

  const { default: Content, frontmatter = {} } = mod
  const Layout = layouts[frontmatter.layout] ?? DefaultLayout

  return (
    <Layout frontmatter={frontmatter}>
      <Content />
    </Layout>
  )
}
