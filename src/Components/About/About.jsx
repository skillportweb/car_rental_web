import React, { useEffect, useState } from 'react'
import { MapPin, Clock, Users, CheckCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const Stat = ({ value, label }) => (
  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-md text-center">
    <div className="text-3xl font-bold text-gray-900">{value}</div>
    <div className="text-sm text-gray-600 mt-1">{label}</div>
  </div>
)

const ServiceCard = ({ title, desc, icon }) => (
  <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 bg-yellow-500 text-gray-900 rounded-lg flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-lg text-gray-900">{title}</h3>
        <p className="text-gray-600 text-sm mt-1">{desc}</p>
      </div>
    </div>
  </div>
)
import BookingFormModal from "../../Pages/HeaderPages/BookingFormModal";

export default function About() {
  const [visible, setVisible] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false);

  const handleOpenModal = () => setShowBookingModal(true);
  const handleCloseModal = () => setShowBookingModal(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="text-gray-900">
      {/* Hero */}
      <section className="relative">
        <div className="h-[56vh] md:h-[64vh] lg:h-[72vh] bg-cover bg-center rounded-b-3xl overflow-hidden" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542362567-b07e54358753?w=1600&q=80&auto=format&fit=crop')` }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center">
            <div className={`max-w-6xl mx-auto px-6 md:px-12 lg:px-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              <div className="bg-white/5 p-6 md:p-10 rounded-2xl backdrop-blur-sm max-w-3xl">
                <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">Premium Car Rentals for Every Journey</h1>
                <p className="text-gray-200 mt-4 text-base md:text-lg">Comfortable rides, verified drivers and a fleet you can trust — city driving, long trips, airport transfers and luxury experiences.</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    className="inline-block px-6 py-3 bg-yellow-500 text-gray-900 rounded-lg font-semibold hover:bg-yellow-400 transition w-full sm:w-auto text-center"
                    onClick={handleOpenModal}
                  >
                    Book Your Car Now
                  </button>
                  <Link to="/blog" className="inline-block px-6 py-3 bg-white/10 text-white rounded-lg border border-white/20 hover:bg-white/20 transition w-full sm:w-auto text-center">Read Our Stories</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Who We Are</h2>
            <p className="text-gray-700 mt-4 text-base md:text-lg leading-relaxed">We are a customer-first car rental company committed to providing safe, reliable and comfortable rides across cities. Our mission is to make travel simpler — whether it's a business airport transfer, a family road trip or an upscale chauffeur experience.</p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="text-yellow-500 mt-1" />
                <span className="text-gray-700">Verified, professional drivers</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="text-yellow-500 mt-1" />
                <span className="text-gray-700">24/7 customer support</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-yellow-500 mt-1" />
                <span className="text-gray-700">Punctual pickups and drop-offs</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-yellow-500 mt-1" />
                <span className="text-gray-700">Conveniently located across major hubs</span>
              </li>
            </ul>
          </div>

          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop" alt="luxury car" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=900&q=80&auto=format&fit=crop" alt="airport transfer" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900&q=80&auto=format&fit=crop" alt="city ride" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&q=80&auto=format&fit=crop" alt="long drive" className="rounded-xl shadow-lg object-cover h-48 w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-12 md:py-20 bg-gray-50 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-sm text-yellow-500 font-semibold uppercase">Our Services</h3>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Tailored rides for every occasion</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard title="Outstation Rides" desc="Comfortable cars for intercity travel and long routes." icon={<svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 7h18M7 7v10a1 1 0 001 1h8a1 1 0 001-1V7' /></svg>} />
            <ServiceCard title="Local Booking" desc="Hourly and daily rentals for city travel and errands." icon={<svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6' /></svg>} />
            <ServiceCard title="Airport Pickup/Drop" desc="Timely pickups and drop-offs with flight tracking." icon={<svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8' /></svg>} />
            <ServiceCard title="Premium Chauffeur" desc="Experienced chauffeurs for a premium traveling experience." icon={<svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' /></svg>} />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className={`space-y-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us</h2>
            <p className="text-gray-700 leading-relaxed">We combine convenience, safety and value — backed by a modern fleet and a team dedicated to service excellence.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="p-3 bg-yellow-500 rounded-lg text-gray-900"><CheckCircle /></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Affordable Pricing</h4>
                  <p className="text-sm text-gray-600">Transparent rates and great value plans.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="p-3 bg-yellow-500 rounded-lg text-gray-900"><Users /></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Verified Drivers</h4>
                  <p className="text-sm text-gray-600">Background-checked and highly rated drivers.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="p-3 bg-yellow-500 rounded-lg text-gray-900"><MapPin /></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Clean & Modern Fleet</h4>
                  <p className="text-sm text-gray-600">Regularly serviced and sanitized vehicles.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="p-3 bg-yellow-500 rounded-lg text-gray-900"><Phone /></div>
                <div>
                  <h4 className="font-semibold text-gray-900">24/7 Support</h4>
                  <p className="text-sm text-gray-600">We're here to help whenever you need us.</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1493238792000-8113da705763?w=900&q=80&auto=format&fit=crop" alt="chauffeur" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80&auto=format&fit=crop" alt="fleet" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop" alt="interior" className="rounded-xl shadow-lg object-cover h-48 w-full" />
              <img src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&q=80&auto=format&fit=crop" alt="road trip" className="rounded-xl shadow-lg object-cover h-48 w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Team Experience */}
      <section className="py-12 md:py-20 bg-yellow-50 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Stat value="15+" label="Years of Experience" />
            <Stat value="120k+" label="Happy Customers" />
            <Stat value="200+" label="Cars Available" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-sm text-yellow-500 font-semibold uppercase">Gallery</h3>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Our Fleet & Journeys</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'https://images.unsplash.com/photo-1541447273152-7c6cf9e9d1f0?w=900&q=80&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900&q=80&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=900&q=80&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=900&q=80&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80&auto=format&fit=crop'
            ].map((src, i) => (
              <div key={i} className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition">
                <img src={src} alt={`gallery-${i}`} className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 bg-gray-900 text-white px-6 md:px-12 lg:px-20 rounded-t-3xl -mt-2">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold">Ready to start your journey?</h3>
            <p className="text-gray-300 mt-2">Book a car in seconds and arrive in style — we’ll take care of the rest.</p>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              className="px-6 py-3 bg-yellow-500 text-gray-900 rounded-lg font-semibold hover:bg-yellow-400 transition"
              onClick={handleOpenModal}
            >
              Book Your Car Now
            </button>
            <a href="/contact" className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/5 transition">Contact Sales</a>
          </div>
        </div>
      </section>
      {showBookingModal && (
        <BookingFormModal open={showBookingModal} onClose={handleCloseModal} />
      )}
    </div>
  )
}
