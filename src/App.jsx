import { useState } from 'react'
import DemoDisclaimer from './components/DemoDisclaimer'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import Experience from './components/Experience'
import SignatureDishes from './components/SignatureDishes'
import WhyPlanB from './components/WhyPlanB'
import Gallery from './components/Gallery'
import ReservationCTA from './components/ReservationCTA'
import Footer from './components/Footer'
import ReservationModal from './components/ReservationModal'
import './index.css'

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <>
      <DemoDisclaimer />
      <Navbar onReserve={openModal} />
      <main>
        <Hero onReserve={openModal} />
        <Reviews />
        <Experience />
        <SignatureDishes />
        <WhyPlanB />
        <Gallery />
        <ReservationCTA onReserve={openModal} />
      </main>
      <Footer onReserve={openModal} />
      <ReservationModal isOpen={isModalOpen} onClose={closeModal} />
    </>
  )
}
