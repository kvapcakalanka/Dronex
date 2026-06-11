export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-primary">⬡ DRONEX</span>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} All rights reserved</p>
        </div>
        <div className="flex gap-8 text-gray-400 text-sm">
          <a href="#" className="hover:text-primary transition">Privacy</a>
          <a href="#" className="hover:text-primary transition">Terms</a>
          <a href="#" className="hover:text-primary transition">Twitter</a>
          <a href="#" className="hover:text-primary transition">Discord</a>
        </div>
      </div>
    </footer>
  )
}