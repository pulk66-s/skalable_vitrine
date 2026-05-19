import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import OffresEntreprise from './components/sections/OffresEntreprise'
import TarifsEntreprise from './components/sections/TarifsEntreprise'
import OffresParticulier from './components/sections/OffresParticulier'
import TarifsParticulier from './components/sections/TarifsParticulier'
import Pourquoi from './components/sections/Pourquoi'
import APropos from './components/sections/APropos'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <div className="bg-brand-bg text-brand-text min-h-screen">
      <Navbar />
      <main>
        <section id="accueil">
          <Hero />
        </section>
        <section id="entreprise">
          <OffresEntreprise />
        </section>
        <section id="tarifs-entreprise">
          <TarifsEntreprise />
        </section>
        <section id="particulier">
          <OffresParticulier />
        </section>
        <section id="tarifs-particulier">
          <TarifsParticulier />
        </section>
        <section id="pourquoi">
          <Pourquoi />
        </section>
        <section id="apropos">
          <APropos />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}
