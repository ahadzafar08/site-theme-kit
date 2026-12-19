import {
  useState,
  useEffect,
  useRef,
  lazy,
  Suspense
} from 'react'

import {
  ArrowUpRight,
  ArrowDown,
  MapPin
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import { Routes, Route, Link } from 'react-router-dom'
import PropertyDetails from './pages/PropertyDetails'
import business from './config/business'
import theme from './config/theme'
import { properties, photo } from './data/properties'

gsap.registerPlugin(ScrollTrigger)

const VillaScene = lazy(() => import('./VillaScene'))

function LazyVillaScene() {
  const containerRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        },
        {
          rootMargin: '200px'
        }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
      <div ref={containerRef} className="hero-3d">
        {visible && (
            <Suspense fallback={<div />}>
              <VillaScene />
            </Suspense>
        )}
      </div>
  )
}


// HOME PAGE COMPONENT
function HomePage() {

  const heroRef = useRef(null)

  useEffect(() => {
    document.title = 'Aurelia Estates | Exceptional Living'

    const ctx = gsap.context(() => {

      gsap.from('.hero-content > *', {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.18,
        ease: 'power3.out',
      })

      gsap.from('.property-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.property-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

    }, heroRef)

    return () => ctx.revert()

  }, [])

  return (
      <main ref={heroRef} data-layout={theme.layout}>

        <Navbar />

        {/* HERO SECTION */}
        <section className="hero">

          <div className="hero-overlay" />

          <LazyVillaScene />

          <div className="hero-content">

            <p className="eyebrow">
              <span />
              EXCEPTIONAL HOMES. EXTRAORDINARY LIVING.
            </p>

            <h1>
              Find Your
              <br />
              <span>Own Horizon.</span>
            </h1>

            <p className="hero-description">
              Discover a curated collection of exceptional
              <br />
              properties designed around the art of living.
            </p>

            <a href="#properties" className="hero-button">
              Explore Properties
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="hero-footer">

            <span>01 / 03 — THE ART OF LIVING</span>

            <a href="#properties">
              SCROLL TO DISCOVER
              <ArrowDown size={13} />
            </a>

          </div>

        </section>

        {/* PROPERTIES SECTION */}
        <section id="properties" className="properties">

          <div className="section-heading">

            <div>
              <p className="eyebrow">
                CURATED COLLECTION
              </p>

              <h2>
                Spaces worth <em>coming home to.</em>
              </h2>
            </div>

            <a href="#contact" className="text-link">
              View all properties
              <ArrowUpRight size={16} />
            </a>

          </div>

          <div className="property-grid">

            {properties.map((property, index) => (

                <Link
                    to={`/property/${property.id}`}
                    className="property-card"
                    key={property.id}
                >

                  <div className="property-image">

                    <img
                        src={photo(property.image, 1000)}
                        alt={property.name}
                        loading="lazy"
                    />

                    <span className="property-number">
                  0{index + 1}
                </span>

                  </div>

                  <p className="property-type">
                    {property.type}
                  </p>

                  <div className="property-info">

                    <div>

                      <h3>{property.name}</h3>

                      <p>
                        <MapPin size={13} />
                        {property.location}
                      </p>

                    </div>

                    <span className="property-price">
                  {property.price}
                </span>

                  </div>

                </Link>

            ))}

          </div>

        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about">

          <p className="eyebrow">
            A DIFFERENT PERSPECTIVE
          </p>

          <h2>
            Beyond properties.
            <br />
            <em>A different way of living.</em>
          </h2>

          <p className="about-description">
            We believe a home is more than an address.
            <br />
            It is a reflection of your aspirations,
            <br />
            personality and the life you want to create.
          </p>

        </section>

        {/* FOOTER */}
        <footer id="contact">

          <p className="eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </p>

          <h2>
            Find your next horizon.
          </h2>

          <a href={`mailto:${business.email}`}>
            Start a conversation
            <ArrowUpRight size={18} />
          </a>

          <p className="copyright">
            © 2026 Aurelia Estates. Concept website.
          </p>

        </footer>

        {/* WHATSAPP BUTTON */}
        <a
            className="whatsapp-float"

            href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hello, I am interested in Aurelia Estates')}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Enquire on WhatsApp"
        >
          Enquire Now ↗
        </a>

      </main>
  )
}

// MAIN APP COMPONENT WITH ROUTING
function App() {

  return (
      <Routes>

        {/* HOME PAGE */}
        <Route
            path="/"
            element={<HomePage />}
        />

        {/* PROPERTY DETAILS PAGE */}
        <Route
            path="/property/:id"
            element={<PropertyDetails />}
        />

      </Routes>
  )
}

export default App