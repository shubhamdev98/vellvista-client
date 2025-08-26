import { useState } from 'react'

const TopOfferBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="w-full bg-[var(--color-accent)] text-white text-xs md:text-sm relative py-1 px-3 top-0 z-50 shadow-sm">
      <p className="text-center break-words">
        🎉 Get 20% off on all perfumes! Use code: <span className="font-bold ml-1">PERFUME20</span>
      </p>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-1 right-2 text-white hover:text-gray-200 transition-colors"
        aria-label="Close offer"
      >
        ✕
      </button>
    </div>
  )
}

export default TopOfferBar
