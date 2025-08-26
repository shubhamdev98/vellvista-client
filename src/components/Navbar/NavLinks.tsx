const NavLinks = () => {
  const links = ['Home', 'Shop', 'Collections', 'Offers', 'About', 'Contact']

  return (
    <>
      {links.map((link) => (
        <a key={link} href={`/${link.toLowerCase()}`} className="hover:text-accent transition">
          {link}
        </a>
      ))}
    </>
  )
}

export default NavLinks
