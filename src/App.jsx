import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import TextAnalyzer from './pages/TextAnalyzer'
import AudioAnalyzer from './pages/AudioAnalyzer'
import Dashboard from './pages/Dashboard'
import Alerts from './pages/Alerts'
import LiveDetection from './pages/LiveDetection'

export default function App() {
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/text-analyzer" element={<TextAnalyzer />} />
            <Route path="/audio-analyzer" element={<AudioAnalyzer />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/live-detection" element={<LiveDetection />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
