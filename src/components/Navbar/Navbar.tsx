import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import NavLinks from './NavLinks'
import SearchBar from './SearchBar'
import CartIcon from './CartIcon'
import UserMenu from './UserMenu'
import TopOfferBar from './TopOfferBar'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-primary text-white sticky top-0 z-50 shadow-md">
      <TopOfferBar />
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <Logo />

        {/* Desktop Links + Icons */}
        <div className="hidden md:flex items-center gap-6">
          <NavLinks />
          <SearchBar />
          <CartIcon />
          <UserMenu />
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center gap-4">
          <CartIcon />
          <UserMenu />
          <button onClick={() => setMenuOpen(!menuOpen)} className="focus:outline-none">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden w-full bg-primary text-white p-4 border-t border-gray-700 flex flex-col space-y-4">
          <SearchBar />
          <NavLinks />
        </div>
      )}
    </nav>
  )
}

export default Navbar
