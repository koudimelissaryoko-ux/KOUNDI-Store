import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import logoWithSloganImg from 'figma:asset/54f563c340a37ee9ed1c73c3bdab34ad909b7f3a.png';

export function Navbar() {
  const { cartCount, isLoggedIn, user, searchQuery, setSearchQuery } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/boutique?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/boutique', label: 'Boutique' },
    { href: '/soumettre', label: 'Donner vos matières' },
    { href: '/a-propos', label: 'À propos' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(251, 247, 240, 0.98)' : 'rgba(251, 247, 240, 0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(129, 52, 5, 0.12)' : '1px solid transparent',
        boxShadow: scrolled ? '0 2px 24px rgba(129,52,5,0.08)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 lg:h-14">

          {/* Logo with slogan — full wordmark */}
          <Link
            to="/"
            className="flex items-center group transition-opacity duration-200 hover:opacity-80"
          >
            <img
              src={logoWithSloganImg}
              alt="KOUNDI — Made to be different"
              style={{
                height: '72px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
                mixBlendMode: 'multiply',
              }}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm tracking-wide transition-colors duration-200 relative group"
                style={{
                  color: location.pathname === link.href ? '#D45113' : '#813405',
                  fontFamily: "'DM Sans', Arial, sans-serif",
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-0.5 transition-all duration-200 group-hover:w-full"
                  style={{
                    backgroundColor: '#D45113',
                    width: location.pathname === link.href ? '100%' : '0%',
                  }}
                />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearch} className="flex items-center gap-2">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Rechercher..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="text-sm px-3 py-1.5 rounded-full border outline-none w-40 lg:w-56 transition-all"
                    style={{
                      borderColor: '#813405',
                      fontFamily: "'DM Sans', Arial, sans-serif",
                      color: '#813405',
                      backgroundColor: 'white',
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                    style={{ color: '#813405' }}
                  >
                    <X size={18} />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-full transition-colors hover:bg-amber-50"
                  style={{ color: '#813405' }}
                  aria-label="Rechercher"
                >
                  <Search size={20} />
                </button>
              )}
            </div>

            {/* Account */}
            <Link
              to={isLoggedIn ? '/compte' : '/connexion'}
              className="p-2 rounded-full transition-colors hover:bg-amber-50 relative"
              style={{ color: '#813405' }}
              aria-label="Compte"
            >
              <User size={20} />
              {isLoggedIn && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: '#606C38' }}
                />
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/panier"
              className="p-2 rounded-full transition-colors hover:bg-amber-50 relative"
              style={{ color: '#813405' }}
              aria-label="Panier"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: '#D45113', fontSize: '11px', fontFamily: "'DM Sans', Arial, sans-serif" }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-full hover:bg-amber-50"
              style={{ color: '#813405' }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div
            className="lg:hidden border-t py-5 flex flex-col gap-1"
            style={{ borderColor: 'rgba(129,52,5,0.12)' }}
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="px-4 py-3 rounded-xl transition-colors text-sm"
                style={{
                  color: location.pathname === link.href ? '#D45113' : '#813405',
                  fontFamily: "'DM Sans', Arial, sans-serif",
                  backgroundColor: location.pathname === link.href ? 'rgba(212,81,19,0.07)' : 'transparent',
                  fontWeight: location.pathname === link.href ? 600 : 400,
                }}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-3 mt-2 border-t" style={{ borderColor: 'rgba(129,52,5,0.12)' }}>
              <Link
                to={isLoggedIn ? '/compte' : '/connexion'}
                className="block py-2 text-sm"
                style={{ color: '#813405', fontFamily: "'DM Sans', Arial, sans-serif" }}
              >
                {isLoggedIn ? `Mon compte (${user?.firstName})` : 'Connexion / Inscription'}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}