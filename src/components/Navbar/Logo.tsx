import LogoImg from '../../assets/image/logo/logo.png'

const Logo = () => {
  return (
    <div className="flex items-center flex-shrink-0">
      <img src={LogoImg} alt="PerfumeX Logo" className="h-12 w-auto object-contain" />
    </div>
  )
}

export default Logo
