import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { MainLayout } from './layout/MainLayout'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Book } from './pages/Book'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { ScrollToTop } from './components/ScrollToTop'
import { SmoothScroll } from './components/ui/SmoothScroll'
import { CustomCursor } from './components/ui/CustomCursor'
import { NoiseOverlay } from './components/ui/NoiseOverlay'
import { AnimatePresence } from 'framer-motion'

function App() {
  const location = useLocation();

  return (
    <CartProvider>
      <div className="bg-prime min-h-screen text-stone-100 font-sans selection:bg-gold-500 selection:text-prime overflow-x-hidden cursor-none">
        <NoiseOverlay />
        <CustomCursor />
        <SmoothScroll>
          <ScrollToTop />
          <MainLayout>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/book" element={<Book />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </AnimatePresence>
          </MainLayout>
        </SmoothScroll>
      </div>
    </CartProvider>
  )
}

export default App
