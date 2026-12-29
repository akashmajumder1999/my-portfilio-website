import { useState } from 'react'
import '../styles/Navbar.css'

function ArrowUpRight() {
  return <span className="arrow" aria-hidden="true">↗</span>
}

function Navbar({ name, role }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to home">
        <span className="brand-mark">AK</span>
        <span><strong>{name}</strong><small>{role}</small></span>
      </a>
      <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
        <span /><span />
      </button>
      <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight /></a>
      </nav>
    </header>
  )
}

export default Navbar
