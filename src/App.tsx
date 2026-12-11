import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Proof } from './components/Proof'
import { Gallery } from './components/Gallery'
import { Healed, Process, Testimonials, About, Care, Footer } from './components/Sections'
import { Quote } from './components/Quote'
import { Dock } from './components/Dock'
import { useScrollReveal } from './components/useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <>
      <a href="#galeria" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-obsidian">Pular para a galeria</a>
      <Header />
      <main>
        <Hero />
        <Proof />
        <Gallery />
        <Healed />
        <Process />
        <Testimonials />
        <About />
        <Quote />
        <Care />
      </main>
      <Footer />
      <Dock />
    </>
  )
}
