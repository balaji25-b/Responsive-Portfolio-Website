import {useState} from 'react'
import {NavLink} from 'react-router-dom'
import './index.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container">
        <div className="logo">MyPortfolio</div>
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({isActive}) => (isActive ? 'active' : '')}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({isActive}) => (isActive ? 'active' : '')}
          >
            About
          </NavLink>
          <NavLink
            to="/projects"
            onClick={closeMenu}
            className={({isActive}) => (isActive ? 'active' : '')}
          >
            Projects
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({isActive}) => (isActive ? 'active' : '')}
          >
            Contact
          </NavLink>
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={toggleMenu}
        >
          <span className="bar"> </span>
          <span className="bar"> </span>
          <span className="bar"> </span>
        </button>
      </div>
    </header>
  )
}

export default Header
