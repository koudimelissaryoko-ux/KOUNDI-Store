import { useState } from 'react';
import { Link } from 'react-router';
import { Facebook, Instagram, Linkedin, ArrowRight, Heart, Check } from 'lucide-react';
import koundiLogoImg from 'figma:asset/a1358b62399b472083264f8d786d12311f28161f.png';
import { RetroFlower, ConcentricRings, PetalAccent } from './DecorativeElements';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer
      style={{
        backgroundColor: '#813405',
        color: '#FBF7F0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Top accent band ── */}
      <div
        style={{
          height: '4px',
          background: 'linear-gradient(90deg, #F9A003 0%, #D45113 38%, #606C38 65%, #F9A003 100%)',
        }}
      />

      {/* ── Decorative shapes — foreground, corners, brand colors ── */}

      {/* Gold retro flower — bottom-right corner, partially clipped */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{ bottom: '-60px', right: '-60px', zIndex: 5 }}
      >
        <RetroFlower color="#F9A003" size={280} opacity={0.22} petals={8} />
      </div>

      {/* Orange retro flower — top-left corner */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{ top: '-50px', left: '-50px', zIndex: 5 }}
      >
        <RetroFlower color="#D45113" size={220} opacity={0.18} petals={6} />
      </div>

      {/* Sage green concentric rings — mid-right edge */}
      <div
        className="absolute pointer-events-none hidden xl:block"
        style={{ top: '35%', right: '-60px', zIndex: 5, transform: 'translateY(-50%)' }}
      >
        <ConcentricRings color="#606C38" size={200} opacity={0.20} />
      </div>

      {/* Cream petal accent — bottom-left */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{ bottom: '20px', left: '30px', zIndex: 5 }}
      >
        <PetalAccent color="#D8DDA4" size={80} opacity={0.18} />
      </div>

      {/* Small gold retro flower — top-right accent */}
      <div
        className="absolute pointer-events-none hidden lg:block"
        style={{ top: '20px', right: '120px', zIndex: 5 }}
      >
        <RetroFlower color="#F9A003" size={60} opacity={0.20} petals={6} />
      </div>

      {/* ── Main content ── */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 relative"
        style={{ zIndex: 10 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand — KOUNDI logo (white flower + gold text on brown via screen blend) */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src={koundiLogoImg}
                alt="KOUNDI"
                style={{
                  height: '100px',
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  mixBlendMode: 'screen',
                }}
              />
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{
                color: 'rgba(251,247,240,0.72)',
                fontFamily: "'DM Sans', Arial, sans-serif",
                lineHeight: 1.8,
              }}
            >
              KOUNDI transforme les matières en pièces uniques, mêlant artisanat, style et créativité pour un monde plus durable.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ backgroundColor: 'rgba(251,247,240,0.12)', color: '#FBF7F0' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = '#D45113';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(251,247,240,0.12)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: '#F9A003', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/boutique', label: 'Boutique' },
                { href: '/soumettre', label: 'Donner vos matières' },
                { href: '/a-propos', label: 'À propos' },
                { href: '/faq', label: 'FAQ' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(251,247,240,0.72)', fontFamily: "'DM Sans', Arial, sans-serif" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F9A003'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(251,247,240,0.72)'; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: '#F9A003', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
            >
              Informations
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/livraison', label: 'Livraison & retours' },
                { href: '/confidentialite', label: 'Confidentialité' },
                { href: '/cgv', label: 'Conditions générales' },
                { href: '/cookies', label: 'Politique cookies' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(251,247,240,0.72)', fontFamily: "'DM Sans', Arial, sans-serif" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F9A003'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(251,247,240,0.72)'; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4
              className="text-xs tracking-[0.3em] uppercase mb-5"
              style={{ color: '#F9A003', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
            >
              Newsletter
            </h4>
            <p
              className="text-sm mb-5"
              style={{ color: 'rgba(251,247,240,0.72)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.7 }}
            >
              Recevez nos nouveautés et inspirations créatives directement dans votre boîte mail.
            </p>
            {subscribed ? (
              <div
                className="py-3 px-4 rounded-xl text-sm"
                style={{ backgroundColor: '#606C38', color: '#FBF7F0', fontFamily: "'DM Sans', Arial, sans-serif" }}
              >
                <Check size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} /> Merci de votre inscription !
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none border-0"
                  style={{
                    backgroundColor: 'rgba(251,247,240,0.10)',
                    color: '#FBF7F0',
                    fontFamily: "'DM Sans', Arial, sans-serif",
                    border: '1px solid rgba(251,247,240,0.18)',
                  }}
                />
                <button
                  type="submit"
                  className="px-3 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  style={{ backgroundColor: '#F9A003', color: '#813405' }}
                  aria-label="S'abonner"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(251,247,240,0.12)' }}
        >
          <p
            className="text-xs flex items-center gap-1"
            style={{ color: 'rgba(251,247,240,0.45)', fontFamily: "'DM Sans', Arial, sans-serif" }}
          >
            © 2026 KOUNDI. Fait avec <Heart size={11} style={{ color: '#D45113' }} fill="#D45113" /> en Afrique de l'Ouest.
          </p>
          <p
            className="text-xs italic"
            style={{ color: 'rgba(251,247,240,0.35)', fontFamily: "'Libre Baskerville', Georgia, serif" }}
          >
            Made to be different.
          </p>
        </div>
      </div>
    </footer>
  );
}