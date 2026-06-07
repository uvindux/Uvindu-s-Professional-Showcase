import Hero from '../components/Hero'
import WhoAmI from '../components/WhoAmI'
import PathCards from '../components/PathCards'
import Services from '../components/Services'
import BeforeAfter from '../components/BeforeAfter'
import Projects from '../components/Projects'
import Teaching from '../components/Teaching'
import Booking from '../components/Booking'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <WhoAmI />
      <PathCards />
      <Services />
      <BeforeAfter />
      <Projects />
      <Teaching />
      <Booking />
      <Footer />
    </>
  )
}
