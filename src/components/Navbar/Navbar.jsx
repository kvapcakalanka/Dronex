import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-primary/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 text-2xl font-bold text-primary">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-black font-bold">⬡</span>
        <span>DRONEX</span>
      </div>

      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        {['Platform', 'Solutions', 'Enterprise', 'Docs'].map(link => (
          <li key={link}>
            <a href="#" className="hover:text-primary transition">
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden md:flex gap-3">
        <button className="border border-primary/50 text-primary px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary/10 transition">
          Sign In
        </button>
        <button className="bg-primary text-black px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition">
          Get Started
        </button>
      </div>

      <button className="md:hidden" onClick={() => setOpen(!open)}>
        <span className="text-white text-2xl">☰</span>
      </button>

      {open && (
        <div className="absolute top-16 left-0 w-full bg-black/90 backdrop-blur flex flex-col items-center gap-6 py-8 md:hidden">
          {['Platform', 'Solutions', 'Enterprise', 'Docs'].map(link => (
            <a key={link} href="#" className="text-gray-300 hover:text-primary">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}