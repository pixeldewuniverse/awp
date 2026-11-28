import { About } from '@/components/sections/About'
import { Business } from '@/components/sections/Business'
import { Commodities } from '@/components/sections/Commodities'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Navbar } from '@/components/sections/Navbar'
import { Process } from '@/components/sections/Process'
import { Values } from '@/components/sections/Values'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Business />
        <Commodities />
        <Values />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
