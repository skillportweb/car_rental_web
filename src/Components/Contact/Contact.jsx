import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Prefer Vite environment variables; fall back to placeholders
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_EMAILJS_PUBLIC_KEY';
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';

if (PUBLIC_KEY && !PUBLIC_KEY.includes('YOUR_')) {
  try {
    emailjs.init(PUBLIC_KEY);
  } catch (err) {
    // initialization failed; we'll handle send errors later
    console.warn('EmailJS init failed:', err);
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pickupLocation: '',
    dropoffLocation: '',
    queryType: 'general',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields');
      setLoading(false);
      return;
    }
    try {
      // If EmailJS credentials are not configured, fall back to a mailto: link
      const missingCreds = [PUBLIC_KEY, SERVICE_ID, TEMPLATE_ID].some(v => !v || v.includes('YOUR_'));
      if (missingCreds) {
        // Build mailto fallback
        const subject = `Contact form: ${formData.queryType} - ${formData.name}`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0APickup: ${formData.pickupLocation}%0D%0ADropoff: ${formData.dropoffLocation}%0D%0AType: ${formData.queryType}%0D%0A%0D%0A${encodeURIComponent(formData.message)}`;
        // Use window.location to open user's email client
        window.location.href = `mailto:info@carrental.com?subject=${encodeURIComponent(subject)}&body=${body}`;

        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', pickupLocation: '', dropoffLocation: '', queryType: 'general', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
        setLoading(false);
        return;
      }

      // Send email using EmailJS (service/template IDs can come from env)
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_email: 'your-email@example.com',
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          pickup_location: formData.pickupLocation,
          dropoff_location: formData.dropoffLocation,
          query_type: formData.queryType,
          message: formData.message
        }
      );

      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', pickupLocation: '', dropoffLocation: '', queryType: 'general', message: '' });
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again later.');
      console.error('Email send error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-yellow-100 py-12 md:py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h1>
          <p className="text-gray-700 text-lg max-w-2xl mx-auto">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 md:py-20 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Phone size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-3">Available 24/7 for your inquiries</p>
              <a href="tel:+919876543210" className="text-yellow-500 font-semibold hover:text-yellow-600 transition">
                +91 98765 43210
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Mail size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-3">We'll get back to you within 24 hours</p>
              <a href="mailto:info@carrental.com" className="text-yellow-500 font-semibold hover:text-yellow-600 transition">
                info@carrental.com
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition text-center">
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-yellow-500 rounded-full flex items-center justify-center">
                  <MapPin size={28} className="text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">
                Sector 62<br />
                Grovy Optiva, Noida, UP
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>

              {/* Success Message */}
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                  <CheckCircle size={24} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-900">Message Sent Successfully!</h4>
                    <p className="text-green-700 text-sm">Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 font-semibold">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    required
                  />
                </div>

                {/* Pick-up City / Location */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Pick-up City / Location *</label>
                  <input
                    type="text"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    placeholder="e.g., New York, Mumbai, Los Angeles"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    required
                  />
                </div>

                {/* Drop-off City / Location */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Drop-off City / Location *</label>
                  <input
                    type="text"
                    name="dropoffLocation"
                    value={formData.dropoffLocation}
                    onChange={handleChange}
                    placeholder="e.g., New York, Mumbai, Los Angeles"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    required
                  />
                </div>

                {/* Query Type Dropdown */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Query Type *</label>
                  <select
                    name="queryType"
                    value={formData.queryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition bg-white text-gray-900"
                    required
                  >
                    <option value="general">General Inquiry</option>
                    <option value="booking">Car Booking</option>
                    <option value="corporate">Corporate Rental</option>
                    <option value="fleet">Fleet Management</option>
                    <option value="complaint">Complaint / Issue</option>
                    <option value="feedback">Feedback / Suggestion</option>
                  </select>
                </div>

                {/* Message / Query Box */}
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Message / Query Box *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your car rental inquiry..."
                    rows="6"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="bg-gray-50 py-12 md:py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Other Ways to Reach Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Live Chat</h3>
              <p className="text-gray-600 mb-4">Chat with our support team in real-time. Available 9 AM - 6 PM EST</p>
              <button className="text-yellow-500 font-semibold hover:text-yellow-600 transition">Start Chat</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-3">WhatsApp Support</h3>
              <p className="text-gray-600 mb-4">Message us on WhatsApp for quick assistance and booking inquiries</p>
              <a href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20help" target="_blank" rel="noopener noreferrer" className="text-yellow-500 font-semibold hover:text-yellow-600 transition">Message on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
