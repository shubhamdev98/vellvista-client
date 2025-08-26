import React from 'react'
import ownerImage from '../../assets/image/founder/profile image.jpg'
import { Instagram, Linkedin, Twitter } from 'lucide-react'

const FounderProfile: React.FC = () => {
  return (
    <section className="py-20 bg-[var(--color-highlight)]">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* Founder Image */}
        <div className="flex-shrink-0 relative group">
          <img
            src={ownerImage}
            alt="Founder of Vellvista"
            className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
          />
          {/* Optional subtle overlay */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
        </div>

        {/* Founder Info */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary)] mb-2">
            Jane Doe
          </h2>
          <p className="text-[var(--color-accent)] font-semibold text-lg md:text-xl mb-4">
            Founder & CEO, Vellvista
          </p>
          <p className="text-[var(--color-primary)]/90 mb-6 md:mb-8 max-w-xl leading-relaxed text-base md:text-lg">
            Jane Doe founded Vellvista with a passion for creating luxurious, high-quality perfumes
            that capture elegance, sophistication, and individuality. With years of experience in
            fragrance design, Jane combines art and science to craft unforgettable scents.
          </p>

          {/* Social Links */}
          <div className="flex justify-center md:justify-start gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors duration-300"
            >
              <Instagram size={28} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors duration-300"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors duration-300"
            >
              <Twitter size={28} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FounderProfile
