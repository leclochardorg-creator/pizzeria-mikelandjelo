'use client'
import Hero from '@/components/Hero'
import Process from '@/components/Process'
import SignaturePizzas from '@/components/SignaturePizzas'
import Menu from '@/components/Menu'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Hero />
      <Process />
      <SignaturePizzas />
      <Menu />
      <Contact />
      <Footer />
    </main>
  )
}
