import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import PaletteProvider from './components/PaletteProvider'
import Nav from './components/Nav'
import Home from './pages/Home'
import OldHome from './pages/OldHome'
import About from './pages/About'
import Work from './pages/Work'
import WorkProject from './pages/WorkProject'
import Studies from './pages/Studies'
import Scent from './pages/Scent'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Photos from './pages/Photos'
import Fonts from './pages/Fonts'
import HolyPlaces from './apps/holy-places/HolyPlaces'
import Dollz from './apps/dollz/Dollz'

// Shared top-level nav wraps most pages via Outlet.
function PageLayout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PaletteProvider>
        <Routes>
          {/* Standalone pages (no shared Nav — they bring their own shell) */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/holy-places" element={<HolyPlaces />} />
          <Route path="/dollz" element={<Dollz />} />

          {/* Pages that share the top-level Nav */}
          <Route element={<PageLayout />}>
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<WorkProject />} />
            <Route path="/code" element={<Studies />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/scent" element={<Scent />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/fonts" element={<Fonts />} />
          </Route>

          {/* Archived — keep for reference */}
          <Route path="/old" element={<OldHome />} />
        </Routes>
      </PaletteProvider>
    </BrowserRouter>
  )
}
