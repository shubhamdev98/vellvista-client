import { useState, useEffect } from 'react'
import { ShoppingCart, X, Plus, Minus } from 'lucide-react'
import one from '../../assets/image/product/one.jpg'
import two from '../../assets/image/hero/slider1.jpg'
import type { CartItem } from '../../types/Navbar/cartItem'

const sampleCartItems: CartItem[] = [
  {
    id: 1,
    name: 'Rose Perfume',
    price: 49,
    quantity: 1,
    image: one,
  },
  {
    id: 2,
    name: 'Vanilla Essence',
    price: 59,
    quantity: 2,
    image: two,
  },
  {
    id: 3,
    name: 'Rose Perfume',
    price: 49,
    quantity: 1,
    image: one,
  },
  {
    id: 4,
    name: 'Vanilla Essence',
    price: 59,
    quantity: 2,
    image: two,
  },
]

const CartIcon = () => {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>(sampleCartItems)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    setTotal(newTotal)
  }, [cartItems])

  const toggleCart = () => setIsCartOpen(!isCartOpen)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const cartElement = document.getElementById('cart-sidebar')
      const cartIconElement = document.getElementById('cart-icon')
      if (
        isCartOpen &&
        cartElement &&
        !cartElement.contains(event.target as Node) &&
        cartIconElement &&
        !cartIconElement.contains(event.target as Node)
      ) {
        setIsCartOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isCartOpen])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }

  const itemsCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  return (
    <>
      {/* Cart Icon */}
      <div id="cart-icon" className="relative cursor-pointer" onClick={toggleCart}>
        <ShoppingCart className="w-6 h-6 text-[var(--color-highlight)]" />
        {itemsCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-[var(--color-accent)] text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {itemsCount}
          </span>
        )}
      </div>

      {/* Cart Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end transition-opacity duration-300">
          {/* Cart Sidebar */}
          <div
            id="cart-sidebar"
            className="bg-white w-full max-w-md h-full overflow-y-auto shadow-2xl animate-slide-in flex flex-col transition-transform duration-300"
          >
            {/* Cart Header */}
            <div className="flex justify-between items-center p-5 border-b border-gray-200">
              <h2 className="text-xl font-bold text-[var(--color-primary)]">
                Your Cart ({itemsCount} items)
              </h2>
              <button
                onClick={toggleCart}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-6 h-6 text-[var(--color-primary)]" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="p-5 flex-1 space-y-5">
              {cartItems.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingCart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 rounded-lg shadow-sm hover:shadow-md transition"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-[var(--color-primary)]">{item.name}</h3>
                      <p className="text-gray-600 font-medium">${item.price}</p>
                      <div className="flex items-center mt-2 border rounded-lg overflow-hidden w-max">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition"
                        >
                          <Minus className="w-4 h-4 text-[var(--color-primary)]" />
                        </button>
                        <span className="px-4 py-1 bg-white font-medium text-[var(--color-primary)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition"
                        >
                          <Plus className="w-4 h-4 text-[var(--color-primary)]" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[var(--color-primary)] text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 text-sm mt-2 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="border-t p-5 sticky bottom-0 bg-white rounded-t-xl shadow-md">
                <div className="flex justify-between mb-4 text-lg font-bold text-[var(--color-primary)]">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-[var(--color-accent)] text-[var(--color-primary)] font-bold py-3 rounded-lg hover:opacity-90 transition">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CartIcon
