import { About } from '@/components/sections/About'
import { Commodities } from '@/components/sections/Commodities'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'
import { Hero } from '@/components/sections/Hero'
import { Navbar } from '@/components/sections/Navbar'
import { Pillars } from '@/components/sections/Pillars'
import { Process } from '@/components/sections/Process'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Pillars />
        <Commodities />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
