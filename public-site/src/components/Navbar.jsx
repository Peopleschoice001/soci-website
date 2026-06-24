import { useState, useEffect } from 'react'

// ── Admin URL: update VITE_ADMIN_URL in .env after Vercel deployment ──────────
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://localhost:5174/'

// ── WhatsApp links ────────────────────────────────────────────────────────────
const WA_DONATE   = 'https://wa.me/23276658882?text=Hello%20SOCI%2C%20I%20want%20to%20make%20a%20donation.'
const WA_INVOLVED = 'https://wa.me/23276658882?text=Hello%20SOCI%2C%20I%20want%20to%20get%20involved%20with%20your%20organization.'

const NAV_LINKS = [
  { label: 'About',        href: '#about'    },
  { label: 'Our Work',     href: '#programs' },
  { label: 'Impact',       href: '#impact'   },
  { label: 'News',         href: '#news'     },
  { label: 'Get Involved', href: '#involved' },
  { label: 'Contact',      href: '#contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`} role="banner">
        <div className="nav-inner">
          {/* Logo */}
          <a href="#home" className="nav-logo" aria-label="SOCI home">
            <img
              src="/soci-logo.jpeg"
              alt="SOCI Logo"
              className="nav-logo-img"
              onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
            />
            <div className="nav-logo-mark" style={{display:'none'}}>S</div>
            <div className="nav-logo-text">
              <div className="nav-logo-name">SOCI</div>
              <div className="nav-logo-sub">Seeds for Change Initiative</div>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="nav-links" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a
                href={WA_DONATE}
                className="nav-cta"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Donate via WhatsApp"
              >
                Donate Now
              </a>
            </li>
            <li>
              <a
                href={ADMIN_URL}
                className="nav-admin-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Admin login"
              >
                Admin
              </a>
            </li>
          </ul>

          <button
            className="nav-hamburger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`nav-mobile ${menuOpen ? 'open' : ''}`} role="navigation" aria-label="Mobile navigation">
        {NAV_LINKS.map(l => (
          <a key={l.href} href={l.href} onClick={closeMenu}>{l.label}</a>
        ))}
        <a
          href={WA_DONATE}
          className="nav-cta"
          style={{ textAlign: 'center', marginTop: '0.5rem' }}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Donate Now
        </a>
        <a
          href={ADMIN_URL}
          className="nav-admin-btn"
          style={{ textAlign: 'center' }}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeMenu}
        >
          Admin
        </a>
      </div>
    </>
  )
}
