import React from 'react'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import amex from '../../assets/image/footer/american-express_349228.png'
import mastercard from '../../assets/image/footer/card_16174534.png'
import paypal from '../../assets/image/footer/paypal_888870.png'
import visa from '../../assets/image/footer/visa_349221.png'
import LogoImg from '../../assets/image/logo/logo.png'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Logo */}
          <div className="lg:col-span-1 flex flex-col items-start">
            <img src={LogoImg} alt="Logo" className="w-15 mb-4" />
            <p className="text-gray-400 mb-6">
              Crafting exquisite fragrances that tell your unique story. Experience luxury in every
              bottle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-5 uppercase tracking-wider">Shop</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  All Fragrances
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Men's Collection
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Women's Collection
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Best Sellers
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-5 uppercase tracking-wider">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Track Order
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-semibold mb-5 uppercase tracking-wider">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin size={18} className="mt-1 mr-3 text-gray-400" />
                <span className="text-gray-400">123 Fragrance Avenue, Paris, France 75001</span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-3 text-gray-400" />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="mr-3 text-gray-400" />
                <span className="text-gray-400">contact@perfumepalace.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h4 className="text-lg font-semibold mb-2">Subscribe to Our Newsletter</h4>
              <p className="text-gray-400">Get updates on new products and special offers</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-3 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] w-full md:w-64"
              />
              <button className="bg-[var(--color-accent)] hover:bg-[var(--color-secondary)] px-6 py-3 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-gray-800 py-5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-3 md:mb-0">
            © {new Date().getFullYear()} Perfume Palace. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <img src={visa} alt="Visa" className="h-6" />
            <img src={mastercard} alt="Mastercard" className="h-6" />
            <img src={paypal} alt="PayPal" className="h-6" />
            <img src={amex} alt="American Express" className="h-6" />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
