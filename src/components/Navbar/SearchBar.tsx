const SearchBar = ({ className }: { className?: string }) => {
  return (
    <input
      type="text"
      placeholder="Search perfumes..."
      className={`px-3 py-2 rounded-md bg-white text-primary focus:outline-none focus:ring-2 focus:ring-accent w-full ${className}`}
    />
  )
}

export default SearchBar
