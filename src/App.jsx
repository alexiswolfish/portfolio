import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PaletteProvider from './components/PaletteProvider'
import Nav from './components/Nav'
import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Photos from './pages/Photos'

export default function App() {
  return (
    <BrowserRouter>
      <PaletteProvider>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/photos" element={<Photos />} />
        </Routes>
      </PaletteProvider>
    </BrowserRouter>
  )
}
