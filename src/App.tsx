import './index.css'
import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Team from './components/sections/Team'
import Stats from './components/sections/Stats'
import Testimonials from './components/sections/Testimonials'
import Clients from './components/sections/Clients'
import Booking from './components/sections/Booking'
import Contacts from './components/sections/Contacts'

function App() {
  return (
    <div className="w-full min-h-screen pt-20.5">
      {/* 1. Navbar — sticky top navigation with utility bar */}
      <Navbar />

      {/* 2. Hero — full-screen image slider with CTAs */}
      <Hero />

      {/* 3. Services — ScrollStack of 11 practice areas + 3 featured cards */}
      <Services />

      {/* 4. Team — ChromaGrid spotlight cards for the two attorneys */}
      <Team />

      {/* 5. Stats — CountUp animated counters: 2220 cases / 2 pros / 1 office */}
      <Stats />

      {/* 6. Testimonials — animated scrolling columns of client reviews */}
      <Testimonials />

      {/* 7. Clients — TextParallaxContent parallax sections for partners */}
      <Clients />

      {/* 8. Booking — BookingCalendar for scheduling consultations */}
      <Booking />

      {/* 9. Contacts — ContactPage with copy buttons, map, and footer */}
      <Contacts />
    </div>
  )
}

export default App
