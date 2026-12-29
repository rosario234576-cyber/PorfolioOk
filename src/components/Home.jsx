import Hero from './Hero.jsx'
import About from './About.jsx'
import AboutMore from './AboutMore.jsx'
import ServicesAccordion from './ServicesAccordion.jsx'
import Connect from './Connect.jsx'
import Reviews from './Reviews.jsx'
import ScrollStatement from './ScrollStatement.jsx'
import BusinessCard from './BusinessCard.jsx'

// Portada
export default function Home({ start }) {
  return (
    <>
      <Hero start={start} />
      <ScrollStatement />
      <About />
      <AboutMore />
      <ServicesAccordion />
      <Reviews />
      <BusinessCard />
      {/* Redes y contacto: solo en la portada */}
      <Connect />
    </>
  )
}
