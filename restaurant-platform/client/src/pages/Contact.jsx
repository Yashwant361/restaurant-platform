import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState(null) // 'success' | 'error' | null
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate sending – replace with real API call if needed
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setLoading(false)
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-charcoal-800 pt-28 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=60')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/80 to-charcoal-800/90" />
        <div className="absolute inset-0 bg-spice-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-accent italic text-saffron-400 text-xl mb-3">Get In Touch</p>
          <h1 className="font-display font-bold text-5xl md:text-6xl text-white mb-4">Contact Us</h1>
          <p className="font-body text-white/60 max-w-xl mx-auto">
            We'd love to hear from you. Reach out to place an order, make a reservation, or just say hello!
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left: Info */}
            <div>
              <p className="section-subtitle mb-3">Visit & Order</p>
              <h2 className="section-title mb-6">We're Here<br /><span className="text-saffron-500">For You</span></h2>
              <p className="font-body text-charcoal-800/60 leading-relaxed mb-8">
                Whether you want to dine in, order for delivery, or make a bulk reservation for a special occasion — our team is ready to serve you with warmth and a smile.
              </p>

              {/* Info cards */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ),
                    label: 'Address',
                    value: 'Station Road, Near Clock Tower, Siwan, Bihar – 841226',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    ),
                    label: 'Phone',
                    value: '+91 98765 43210',
                    link: 'tel:+919876543210',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    ),
                    label: 'Email',
                    value: 'anshrestaurant@gmail.com',
                    link: 'mailto:anshrestaurant@gmail.com',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                    label: 'Opening Hours',
                    value: 'Monday – Sunday: 10:00 AM – 10:30 PM',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 bg-white border border-cream-200 rounded-xl p-4 shadow-card">
                    <div className="w-10 h-10 bg-saffron-100 text-saffron-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-display font-semibold text-charcoal-800 text-sm mb-0.5">{item.label}</p>
                      {item.link ? (
                        <a href={item.link} className="font-body text-sm text-saffron-600 hover:underline">{item.value}</a>
                      ) : (
                        <p className="font-body text-sm text-charcoal-800/60">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919876543210?text=Hi%20Ansh%20Restaurant%2C%20I%20would%20like%20to%20place%20an%20order!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-body font-semibold py-4 rounded-xl transition-all duration-200 hover:shadow-lg text-base w-full"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Order on WhatsApp — Quick & Easy
              </a>
            </div>

            {/* Right: Contact Form */}
            <div className="bg-white rounded-3xl shadow-warm-lg border border-cream-100 p-8">
              <h3 className="font-display font-bold text-2xl text-charcoal-800 mb-2">Send Us a Message</h3>
              <p className="font-body text-sm text-charcoal-800/50 mb-8">We'll get back to you within a few hours.</p>

              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-body text-sm text-green-700 font-medium">
                    Message sent! We'll be in touch soon. 🙏
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal-800 mb-1.5">
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Rahul Kumar"
                      className="w-full px-4 py-3 border border-cream-200 rounded-xl font-body text-sm focus:outline-none focus:border-saffron-400 focus:ring-2 focus:ring-saffron-100 bg-cream-50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-sm font-medium text-charcoal-800 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 border border-cream-200 rounded-xl font-body text-sm focus:outline-none focus:border-saffron-400 focus:ring-2 focus:ring-saffron-100 bg-cream-50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-body text-sm font-medium text-charcoal-800 mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-cream-200 rounded-xl font-body text-sm focus:outline-none focus:border-saffron-400 focus:ring-2 focus:ring-saffron-100 bg-cream-50 transition-all"
                  />
                </div>

                <div>
                  <label className="block font-body text-sm font-medium text-charcoal-800 mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your order, reservation details, feedback, or any question..."
                    className="w-full px-4 py-3 border border-cream-200 rounded-xl font-body text-sm focus:outline-none focus:border-saffron-400 focus:ring-2 focus:ring-saffron-100 bg-cream-50 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-4 text-base flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Map */}
      <section className="h-96 relative">
        <iframe
          title="Ansh Restaurant Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.124!2d84.354!3d26.220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEzJzEyLjAiTiA4NMKwMjEnMTQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        {/* Overlay card */}
        <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-warm-lg p-4 max-w-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-saffron-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </div>
            <div>
              <p className="font-display font-bold text-charcoal-800 text-sm">Ansh Restaurant</p>
              <p className="font-body text-xs text-charcoal-800/50">Station Road, Siwan, Bihar</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
