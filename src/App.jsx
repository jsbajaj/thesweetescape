import { useState } from 'react'
import './index.css'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import GalleryPage from './components/GalleryPage'
import Order from './components/Order'
import Footer from './components/Footer'

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  const openGallery = (idx = null) => {
    setLightboxIdx(idx)
    setGalleryOpen(true)
    window.scrollTo(0, 0)
  }

  const closeGallery = () => {
    setGalleryOpen(false)
    setLightboxIdx(null)
  }

  if (galleryOpen) {
    return <GalleryPage onClose={closeGallery} initialIdx={lightboxIdx} />
  }

  return (
    <>
      <Navbar onGalleryOpen={() => openGallery()} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <Gallery
          onImageClick={idx => openGallery(idx)}
          onGalleryPageOpen={() => openGallery()}
        />
        <Order />
      </main>
      <Footer />
    </>
  )
}