import { useState, useRef, useEffect } from 'react'
import { User, LogIn, UserPlus, LogOut, Settings, Heart } from 'lucide-react'

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleDropdown = () => setIsOpen(!isOpen)
  const handleLogin = () => {
    setIsLoggedIn(true)
    setIsOpen(false)
  }
  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* User Icon */}
      <div
        className="cursor-pointer p-2 rounded-full hover:bg-[var(--color-primary)] transition-colors"
        onClick={toggleDropdown}
      >
        <User className="w-5 h-5 text-[var(--color-highlight)]" />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-[var(--color-highlight)] py-2 z-50">
          {isLoggedIn ? (
            <>
              {/* User Info */}
              <div className="px-4 py-3 border-b border-[var(--color-highlight)]">
                <p className="text-sm font-semibold text-[var(--color-primary)]">Welcome back!</p>
                <p className="text-xs text-gray-500 truncate">user@example.com</p>
              </div>

              {/* Menu Items */}
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[var(--color-primary)]">
                <User className="w-4 h-4" /> Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[var(--color-primary)]">
                <Heart className="w-4 h-4" /> Wishlist
              </button>
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[var(--color-primary)]">
                <Settings className="w-4 h-4" /> Settings
              </button>

              <div className="border-t border-[var(--color-highlight)] my-1"></div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[#E53935]"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              {/* Guest Menu */}
              <button
                onClick={handleLogin}
                className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[var(--color-primary)]"
              >
                <LogIn className="w-4 h-4" /> Login
              </button>
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] flex items-center gap-2 text-[var(--color-primary)]">
                <UserPlus className="w-4 h-4" /> Create Account
              </button>
              <div className="border-t border-[var(--color-highlight)] my-1"></div>
              <button className="w-full text-left px-4 py-2 text-sm hover:bg-[var(--color-highlight)] text-[var(--color-primary)]">
                Guest Checkout
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default UserMenu
