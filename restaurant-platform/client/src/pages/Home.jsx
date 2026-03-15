import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import MenuCard from '../components/MenuCard'
import { menuService } from '../services/api'

const FALLBACK_POPULAR = [
  {
    _id: '1',
    name: 'Chicken Biryani',
    price: 180,
    category: 'Biryani',
    description: 'Aromatic basmati rice layered with tender chicken, whole spices, caramelized onions and saffron — a royal feast.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
    available: true,
  },
  {
    _id: '2',
    name: 'Paneer Butter Masala',
    price: 160,
    category: 'Paneer',
    description: 'Silky tomato-cashew gravy enveloping fresh cottage cheese cubes, kissed with cream and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80',
    available: true,
  },
  {
    _id: '3',
    name: 'Dal Makhani',
    price: 130,
    category: 'Main Course',
    description: 'Slow-cooked black lentils simmered overnight in buttery tomato sauce — the soul of Punjabi cuisine.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
    available: true,
  },
  {
    _id: '4',
    name: 'Veg Manchurian',
    price: 120,
    category: 'Chinese',
    description: 'Crispy vegetable dumplings tossed in a tangy, spicy Indo-Chinese sauce with spring onions.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80',
    available: true,
  },
]

const reviews = [
  {
    id: 1,
    name: 'Rahul Kumar',
    location: 'Siwan',
    rating: 5,
    text: 'Best biryani in Siwan! The chicken biryani here is absolutely divine. The spices are perfectly balanced and the rice is always cooked to perfection.',
    avatar: 'RK',
    color: 'bg-saffron-500',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Priya Singh',
    location: 'Patna',
    rating: 5,
    text: 'I visited Ansh Restaurant last month and was blown away by the paneer dishes. The dal makhani was rich and creamy. Will definitely come back!',
    avatar: 'PS',
    color: 'bg-spice-500',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Amit Gupta',
    location: 'Siwan',
    rating: 5,
    text: 'Family favourite! We celebrate all our special occasions here. The staff is warm, the ambience is great, and the food is consistently excellent.',
    avatar: 'AG',
    color: 'bg-amber-500',
    date: '3 weeks ago',
  },
]

function StarRating({ count = 5 }) {
  return (
    <div className="stars flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  )
}

export default function Home() {
  const [popularItems, setPopularItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    menuService.getAll()
      .then(({ data }) => {
        const items = data.data || data
        const popular = items.filter(i => i.available).slice(0, 4)
        setPopularItems(popular.length >= 4 ? popular : FALLBACK_POPULAR)
      })
      .catch(() => setPopularItems(FALLBACK_POPULAR))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Features Strip */}
      <section className="bg-saffron-500 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {[
              { icon: '🏆', title: 'Award Winning', desc: 'Best Restaurant Siwan' },
              { icon: '🌿', title: 'Fresh Ingredients', desc: 'Farm-to-table daily' },
              { icon: '⚡', title: 'Quick Delivery', desc: 'Within 5km radius' },
              { icon: '🍽️', title: 'Pure Veg & Non-Veg', desc: 'All tastes welcome' },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center gap-2">
                <span className="text-3xl">{f.icon}</span>
                <p className="font-display font-semibold text-base">{f.title}</p>
                <p className="font-body text-xs text-white/75">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle mb-3">Customer Favourites</p>
            <h2 className="section-title mb-4">Popular Dishes</h2>
            <div className="ornament-divider max-w-xs mx-auto my-4">
              <span className="text-saffron-400 text-xl">✦</span>
            </div>
            <p className="font-body text-charcoal-800/60 max-w-xl mx-auto mt-4">
              Our most-loved dishes, crafted with authentic spices and time-honoured recipes from the heart of Bihar.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card animate-pulse">
                  <div className="h-52 bg-cream-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-cream-200 rounded w-3/4" />
                    <div className="h-3 bg-cream-200 rounded w-full" />
                    <div className="h-3 bg-cream-200 rounded w-2/3" />
                    <div className="h-10 bg-cream-200 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularItems.map((item) => (
                <MenuCard key={item._id} item={item} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/menu" className="btn-primary inline-flex items-center gap-2 text-base px-10 py-4">
              View Full Menu
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Images grid */}
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80"
                alt="Restaurant interior"
                className="rounded-2xl w-full h-64 object-cover shadow-warm"
              />
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80"
                alt="Delicious food"
                className="rounded-2xl w-full h-64 object-cover shadow-warm mt-8"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-saffron-500 text-white rounded-2xl p-5 shadow-warm-lg">
                <p className="font-display font-bold text-4xl">15+</p>
                <p className="font-body text-sm text-white/80">Years of Excellence</p>
              </div>
            </div>

            {/* Text */}
            <div>
              <p className="section-subtitle mb-3">Our Story</p>
              <h2 className="section-title mb-6">
                A Taste of<br />
                <span className="text-saffron-500">Bihar's Heart</span>
              </h2>
              <p className="font-body text-charcoal-800/70 leading-relaxed mb-4">
                Founded in 2010, Ansh Restaurant has been a beloved institution in Siwan. What started as a small eatery with a handful of recipes passed down through generations has blossomed into the city's favourite dining destination.
              </p>
              <p className="font-body text-charcoal-800/70 leading-relaxed mb-8">
                We source our spices locally, support Bihar's farmers, and cook every dish with the same passion and dedication that our founder Ansh Kumar instilled on day one. Every plate that leaves our kitchen carries the warmth of home.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { value: '50+', label: 'Signature Dishes' },
                  { value: '10K+', label: 'Happy Customers' },
                  { value: '4.8★', label: 'Average Rating' },
                  { value: '100%', label: 'Fresh Ingredients' },
                ].map((s) => (
                  <div key={s.label} className="bg-cream-50 rounded-xl p-4 text-center">
                    <p className="font-display font-bold text-2xl text-saffron-500">{s.value}</p>
                    <p className="font-body text-xs text-charcoal-800/60 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn-outline inline-flex items-center gap-2">
                Visit Us Today
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20 bg-charcoal-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-spice-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="font-accent italic text-saffron-400 text-xl mb-3">What Our Guests Say</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">Customer Reviews</h2>
            <div className="ornament-divider max-w-xs mx-auto my-4">
              <span className="text-saffron-400 text-xl">✦</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center`}>
                      <span className="text-white font-display font-bold text-sm">{review.avatar}</span>
                    </div>
                    <div>
                      <p className="font-display font-semibold text-white text-sm">{review.name}</p>
                      <p className="font-body text-xs text-white/40">{review.location} · {review.date}</p>
                    </div>
                  </div>
                  <StarRating count={review.rating} />
                </div>
                <p className="font-body text-sm text-white/70 leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            ))}
          </div>

          {/* Overall rating */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-8 py-4">
              <div>
                <p className="font-display font-bold text-5xl text-saffron-400">4.8</p>
                <StarRating count={5} />
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-left">
                <p className="font-body text-white/60 text-sm">Based on 500+ reviews</p>
                <p className="font-display font-semibold text-white text-sm">Google · Zomato · Swiggy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Map */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-subtitle mb-3">Find Us</p>
            <h2 className="section-title mb-4">Our Location</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Info Cards */}
            <div className="space-y-5">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  title: 'Address',
                  content: 'Station Road, Near Clock Tower, Siwan, Bihar – 841226',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  title: 'Phone',
                  content: '+91 98765 43210',
                  link: 'tel:+919876543210',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  title: 'Hours',
                  content: 'Monday – Sunday\n10:00 AM – 10:30 PM',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 bg-cream-50 border border-cream-200 rounded-xl p-4">
                  <div className="w-10 h-10 bg-saffron-100 text-saffron-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-charcoal-800 text-sm mb-0.5">{item.title}</p>
                    {item.link ? (
                      <a href={item.link} className="font-body text-sm text-saffron-600 hover:text-saffron-700">{item.content}</a>
                    ) : (
                      <p className="font-body text-sm text-charcoal-800/60 whitespace-pre-line">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}

              <a
                href="https://wa.me/919876543210?text=Hi%20Ansh%20Restaurant%2C%20I%20would%20like%20to%20place%20an%20order!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-body font-semibold py-3 rounded-xl transition-all duration-200 hover:shadow-lg w-full"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Order on WhatsApp
              </a>
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl overflow-hidden shadow-warm-lg h-80 lg:h-full min-h-72 border border-cream-200">
                <iframe
                  title="Ansh Restaurant Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.124!2d84.354!3d26.220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEzJzEyLjAiTiA4NMKwMjEnMTQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
