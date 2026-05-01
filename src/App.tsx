import { BrowserRouter, Routes, Route, Link } from 'react-router'
import Home from '@/pages/Home'
import About from '@/pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <nav className="fixed top-0 flex w-full items-center gap-6 border-b bg-background/80 px-6 py-3 backdrop-blur-sm">
        <Link to="/" className="font-semibold">
          Home
        </Link>
        <Link to="/about" className="text-muted-foreground hover:text-foreground">
          About
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
