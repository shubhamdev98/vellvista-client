import { useState, useEffect } from 'react'
import one from '../../assets/image/hero/slider3.jpg'
import two from '../../assets/image/hero/slider2.jpg'
import three from '../../assets/image/hero/slider1.jpg'
import type { Slide } from '../../types/Hero/hero'

const slides: Slide[] = [
  {
    id: 1,
    title: 'Discover Luxury Perfumes',
    subtitle: 'Elegance and sophistication in every fragrance.',
    imageUrl: one,
    ctaText: 'Shop Now',
    ctaLink: '/shop',
  },
  {
    id: 2,
    title: 'Fragrance for Every Mood',
    subtitle: 'Find the perfect scent for any occasion.',
    imageUrl: two,
    ctaText: 'Explore Collection',
    ctaLink: '/collections',
  },
  {
    id: 3,
    title: 'Limited Time Offers',
    subtitle: 'Get your favorite perfumes at exclusive prices.',
    imageUrl: three,
    ctaText: 'View Offers',
    ctaLink: '/offers',
  },
]

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const goToSlide = (index: number) => setCurrentSlide(index)

  return (
    <section className="relative w-full overflow-hidden h-screen sm:h-[80vh] md:h-[85vh] lg:h-[90vh] xl:h-[95vh]">
      {/* Slider */}
      <div
        className="flex transition-transform duration-700 ease-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 relative h-full">
            <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>

            {/* Content */}
            <div
              className="absolute inset-0 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-6xl mx-auto z-10
                        items-center md:items-start text-center md:text-left"
            >
              {/* Premium Badge */}
              <div className="bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full inline-flex items-center mb-3 sm:mb-4 md:mb-5 border border-white/20 self-center md:self-start">
                <span className="h-1.5 w-1.5 bg-yellow-400 rounded-full mr-2 animate-pulse"></span>
                <span className="text-white text-xs sm:text-sm font-medium tracking-wide">
                  Premium Fragrances
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-2 sm:mb-3 md:mb-4 max-w-4xl">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 mb-4 sm:mb-5 md:mb-6 max-w-2xl font-light">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto justify-center md:justify-start">
                <a
                  href={slide.ctaLink}
                  className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-5 py-3 sm:px-6 sm:py-3.5 rounded-md transition-all duration-300 w-full sm:w-auto text-center 
                         hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center"
                >
                  <span>{slide.ctaText}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
                <a
                  href="/about"
                  className="border border-white/40 hover:border-white text-white px-5 py-3 sm:px-6 sm:py-3.5 rounded-md transition-all duration-300 w-full sm:w-auto text-center
                         hover:bg-white/10 backdrop-blur-sm"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slider dots */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative gradient at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
    </section>
  )
}

export default HeroSection
