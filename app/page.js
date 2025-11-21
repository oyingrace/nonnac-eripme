// app/page.jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Sounds from './components/Sounds'
import Bio from './components/Bio'
import Services from './components/Services'
/*import Contact from '@/components/Contact' */

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Sounds />
      <Bio />
      <Services />
     {/* <Contact /> */}
    </main>
  )
}