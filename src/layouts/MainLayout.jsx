import Footer from '../components/Footer/Footer'
import Navbar from '../components/Navbar/Navbar'

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}