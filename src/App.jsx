
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Portfolio from './pages/Portfolio'
import QingshanDetail from './pages/QingshanDetail'
import PosterDetail from './pages/PosterDetail'
import Skills from './pages/Skills'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />

        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/qingshan" element={<QingshanDetail />} />
        <Route path="/portfolio/poster" element={<PosterDetail />} />

        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
