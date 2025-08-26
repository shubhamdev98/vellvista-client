import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import NavLinks from './NavLinks'
import SearchBar from './SearchBar'
import CartIcon from './CartIcon'
import UserMenu from './UserMenu'

const HamburgerMenu = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Hamburger button */}
      <button onClick={() => setOpen(true)} className="md:hidden text-white focus:outline-none">
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-primary z-50 transform ${
          open ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 shadow-lg`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-lg font-bold">Menu</h2>
          <button onClick={() => setOpen(false)} className="text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col p-4 space-y-4">
          <NavLinks />
          <SearchBar />
          <div className="flex items-center gap-4 mt-4">
            <CartIcon />
            <UserMenu />
          </div>
        </div>
      </div>

      {/* Overlay background */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
        ></div>
      )}
    </>
  )
}

export default HamburgerMenu
