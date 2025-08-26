import { FcGoogle } from 'react-icons/fc'
import { FaApple } from 'react-icons/fa'
import LogoImg from '../../assets/image/logo/logo.png'
import PerfumeImg from '../../assets/image/product/one.jpg' // replace with your image

const Signup = () => {
  return (
    <div className="h-screen w-full flex">
      {/* Left Fixed Image Section */}
      <div className="hidden md:block w-1/2 h-screen fixed top-0 left-0">
        <img src={PerfumeImg} alt="Perfume" className="h-full w-full object-cover" />
      </div>

      {/* Right Scrollable Content Section */}
      <div className="flex flex-col bg-white w-full md:w-1/2 md:ml-[50%] h-screen overflow-y-auto">
        <div className="flex-1 flex flex-col justify-center items-center">
          <div className="max-w-sm w-full px-6 py-8 flex flex-col">
            {/* Logo */}
            <div className="flex justify-center mb-4">
              <img src={LogoImg} alt="Logo" className="h-12" />
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-center text-[var(--color-primary)] mb-1">
              Create Account
            </h2>
            <p className="text-center text-gray-500 mb-6 text-sm">
              Sign up to start your fragrance journey
            </p>

            {/* Social Logins */}
            <div className="space-y-3 mb-5">
              <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-100 transition text-sm">
                <FcGoogle className="text-lg" /> Continue with Google
              </button>
              <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-100 transition text-sm">
                <FaApple className="text-lg" /> Continue with Apple
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center mb-5">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="px-2 text-gray-500 text-xs">or</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>

            {/* Form */}
            <form className="space-y-3 flex-grow">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium mb-1">First Name</label>
                  <input
                    type="text"
                    placeholder="First name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg 
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Last Name</label>
                  <input
                    type="text"
                    placeholder="Last name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg 
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium mb-1">Confirm Password</label>
                <input
                  type="password"
                  placeholder="Re-enter your password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[var(--color-primary)] text-white rounded-lg font-medium 
              hover:text-[var(--color-primary)] hover:bg-[var(--color-accent)] transition text-sm"
              >
                Sign Up
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-xs text-gray-500 mt-5">
              Already have an account?{' '}
              <a href="#" className="text-[var(--color-accent)] font-medium hover:underline">
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
