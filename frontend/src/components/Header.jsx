import { Link } from 'react-router'
import logo from '../assets/logo.png'

function Header() {
  return (
    <header>
         <Link to="/">
     <img src={logo} alt="Trouve ton artisan - Accueil" className='logo'/>
      </Link>
    </header>
  )
}

export default Header