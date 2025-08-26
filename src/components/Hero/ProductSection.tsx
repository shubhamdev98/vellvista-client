import React, { useState } from 'react'
import one from '../../assets/image/product/one.jpg'
import two from '../../assets/image/product/two.jpg'
import three from '../../assets/image/product/three.jpg'
import four from '../../assets/image/product/four.jpg'
import { Heart, Star, ShoppingCart } from 'lucide-react'
import type { Product } from '../../types/Hero/product' // 👈 type-only import

const products: Product[] = [
  {
    id: 1,
    name: 'Rose Perfume',
    price: '$49',
    originalPrice: '$59',
    image: one,
    rating: 4.8,
    reviews: 142,
    isNew: true,
    category: 'Women',
  },
  {
    id: 2,
    name: 'Vanilla Essence',
    price: '$59',
    originalPrice: '$69',
    image: two,
    rating: 4.5,
    reviews: 89,
    isNew: false,
    category: 'Men',
  },
  {
    id: 3,
    name: 'Citrus Splash',
    price: '$39',
    originalPrice: '$49',
    image: three,
    rating: 4.2,
    reviews: 56,
    isNew: true,
    category: 'Unisex',
  },
  {
    id: 4,
    name: 'Mystic Oud',
    price: '$79',
    originalPrice: '$99',
    image: four,
    rating: 4.9,
    reviews: 201,
    isNew: false,
    category: 'Men',
  },
  {
    id: 5,
    name: 'Lavender Breeze',
    price: '$45',
    originalPrice: '$55',
    image: one,
    rating: 4.6,
    reviews: 134,
    isNew: true,
    category: 'Women',
  },
  {
    id: 6,
    name: 'Sandalwood Charm',
    price: '$65',
    originalPrice: '$80',
    image: two,
    rating: 4.7,
    reviews: 98,
    isNew: false,
    category: 'Men',
  },
  {
    id: 7,
    name: 'Fresh Jasmine',
    price: '$52',
    originalPrice: '$62',
    image: three,
    rating: 4.3,
    reviews: 76,
    isNew: true,
    category: 'Women',
  },
  {
    id: 8,
    name: 'Ocean Mist',
    price: '$48',
    originalPrice: '$58',
    image: four,
    rating: 4.4,
    reviews: 112,
    isNew: false,
    category: 'Unisex',
  },
]

const categories: Array<Product['category'] | 'New' | 'All'> = ['Women', 'Men', 'Unisex', 'New']

const ProductSection: React.FC = () => {
  const [wishlist, setWishlist] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'New' | Product['category']>(
    'All',
  )
  const [visibleCount, setVisibleCount] = useState<number>(4)
  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  const visibleProducts = filteredProducts.slice(0, visibleCount)

  const loadMore = () => {
    setVisibleCount((prev) => prev + 4)
  }

  return (
    <section className="py-16 bg-[var(--color-highlight)]">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Premium Perfumes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our exquisite collection of fragrances crafted with the finest ingredients for
            lasting impression.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-8 text-sm md:text-base">
          <span
            className={`cursor-pointer px-4 py-1 rounded-full font-medium transition-colors duration-300 ${
              selectedCategory === 'All'
                ? 'bg-[var(--color-accent)] text-white'
                : 'text-gray-600 hover:text-[var(--color-primary)]'
            }`}
            onClick={() => {
              setSelectedCategory('All')
              setVisibleCount(4)
            }}
          >
            All
          </span>
          {categories.map((cat, index) => (
            <React.Fragment key={cat}>
              <span
                className={`cursor-pointer px-4 py-1 rounded-full font-medium transition-colors duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-gray-600 hover:text-[var(--color-primary)]'
                }`}
                onClick={() => {
                  setSelectedCategory(cat)
                  setVisibleCount(4)
                }}
              >
                {cat}
              </span>
              {index < categories.length - 1 && (
                <span className="hidden md:inline-block text-gray-400 font-bold select-none mx-2">
                  |
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-sm shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="relative">
                {product.isNew && (
                  <span className="absolute top-3 left-3 bg-[var(--color-accent)] text-white text-xs font-semibold px-2 py-1 rounded">
                    New
                  </span>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow hover:bg-red-50 transition-colors"
                >
                  <Heart
                    size={18}
                    className={
                      wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'
                    }
                  />
                </button>
                <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
              </div>

              <div className="p-5">
                <div className="flex items-center mb-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-2">({product.reviews})</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                  {product.name}
                </h3>

                <div className="flex items-center mb-4 gap-2">
                  <span className="text-xl font-bold text-[var(--color-primary)]">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                <button className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white font-medium py-3 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2">
                  <ShoppingCart size={18} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredProducts.length && (
          <div className="text-center mt-12">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white rounded-md transition-colors duration-300 font-medium"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductSection
