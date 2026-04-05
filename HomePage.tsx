import { useRef } from 'react';
import { Link } from 'react-router';
import { ArrowDown, Leaf, Recycle, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import {
  RetroFlower,
  OrganicBlob,
  OrganicBlob2,
  ConcentricRings,
  PetalAccent,
} from '../components/DecorativeElements';
import koundiLogoLarge from 'figma:asset/54f563c340a37ee9ed1c73c3bdab34ad909b7f3a.png';
import brandSectionImg from 'figma:asset/9ffb03468824375aadf1aa17e342f6ab6be95f99.png';

const HERO_BG =
  'https://images.unsplash.com/photo-1688377116702-5fb489a7f089?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwaGFuZG1hZGUlMjBjcmFmdHMlMjB3YXJtJTIwZWFydGh5JTIwdG9uZXMlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzU0MDQxMzN8MA&ixlib=rb-4.1.0&q=80&w=1080';
const BRAND_BG =
  'https://images.unsplash.com/photo-1607953793291-553e3917caa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xlZCUyMGZhYnJpYyUyMHVwY3ljbGVkJTIwdGV4dGlsZSUyMHN1c3RhaW5hYmxlJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzU0MDQxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080';

/** Thin gradient accent line between sections */
function SectionAccent() {
  return (
    <div aria-hidden="true">
      <div
        style={{
          height: '3px',
          background:
            'linear-gradient(90deg, transparent, #F9A003 25%, #D45113 50%, #F9A003 75%, transparent)',
        }}
      />
    </div>
  );
}

export function HomePage() {
  const productsRef = useRef<HTMLDivElement>(null);
  const featuredProducts = products.slice(0, 4);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ backgroundColor: '#FBF7F0' }}>

      {/* ════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ minHeight: '58vh', backgroundColor: '#FBF7F0' }}
      >

        {/* ── Foreground decorative shapes — z-5, at corners/edges, brand colors ── */}

        {/* Gold 8-petal flower — top-right, partially clipped */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-70px', right: '-70px', zIndex: 5 }}
        >
          <RetroFlower color="#F9A003" size={360} opacity={0.22} petals={8} />
        </div>

        {/* Cream concentric rings — bottom-left, partially clipped */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '-50px', left: '-55px', zIndex: 5 }}
        >
          <ConcentricRings color="#606C38" size={300} opacity={0.18} />
        </div>

        {/* Orange 6-petal flower — mid right edge */}
        <div
          className="absolute pointer-events-none hidden xl:block"
          style={{ top: '38%', right: '-20px', zIndex: 5 }}
        >
          <RetroFlower color="#D45113" size={140} opacity={0.20} petals={6} />
        </div>

        {/* Sage green petal — bottom right */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '60px', right: '4%', zIndex: 5 }}
        >
          <PetalAccent color="#606C38" size={100} opacity={0.22} />
        </div>

        {/* Brown blob — top-left, partially clipped */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-30px', left: '-30px', zIndex: 5, width: '220px', height: '220px' }}
        >
          <OrganicBlob color="#D45113" opacity={0.14} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Content — z-10 (above all shapes) */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-16 pb-6">

          {/* KOUNDI Logo — très grand, sur fond beige */}
          <div className="flex justify-center mb-1">
            <img
              src={koundiLogoLarge}
              alt="KOUNDI — Made to be different"
              style={{
                width: 'min(700px, 90vw)',
                height: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>

          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="h-px w-16" style={{ backgroundColor: 'rgba(212,81,19,0.35)' }} />
            <RetroFlower color="#D45113" size={22} opacity={0.7} petals={6} />
            <div className="h-px w-16" style={{ backgroundColor: 'rgba(212,81,19,0.35)' }} />
          </div>

          <p
            className="mb-4 max-w-lg mx-auto"
            style={{
              color: 'rgba(129,52,5,0.72)',
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              fontStyle: 'italic',
              lineHeight: 1.75,
            }}
          >
            Des créations uniques entre artisanat, style et créativité
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/boutique"
              className="px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl text-sm tracking-wider"
              style={{
                backgroundColor: '#813405',
                color: '#FBF7F0',
                fontFamily: "'DM Sans', Arial, sans-serif",
                fontWeight: 700,
                boxShadow: '0 4px 24px rgba(129,52,5,0.28)',
              }}
            >
              Découvrir la collection
            </Link>
            <button
              onClick={scrollToProducts}
              className="px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wider"
              style={{
                border: '2px solid rgba(212,81,19,0.50)',
                color: '#813405',
                fontFamily: "'DM Sans', Arial, sans-serif",
                backgroundColor: 'transparent',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(212,81,19,0.07)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              }}
            >
              Explorer la boutique
            </button>
          </div>

          <button
            onClick={scrollToProducts}
            className="mt-5 flex flex-col items-center gap-2 mx-auto animate-bounce"
            style={{ color: '#813405' }}
          >
            <span className="text-xs tracking-widest" style={{ fontFamily: "'DM Sans', Arial, sans-serif" }}>
              DÉFILER
            </span>
            <ArrowDown size={16} />
          </button>
        </div>
      </section>

      <SectionAccent />

      {/* ════════════════════════════════════════════
          BRAND SECTION
      ════════════════════════════════════════════ */}
      <section className="py-28 px-4 relative overflow-hidden" style={{ backgroundColor: '#FBF7F0' }}>

        {/* ── Foreground decorative shapes at edges — z-5 ── */}

        {/* Sage green blob — top-right corner */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-30px', right: '-30px', zIndex: 5, width: '340px', height: '340px' }}
        >
          <OrganicBlob2 color="#606C38" opacity={0.18} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Gold 6-petal flower — bottom-left edge */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '-40px', left: '-40px', zIndex: 5 }}
        >
          <RetroFlower color="#F9A003" size={200} opacity={0.22} petals={6} />
        </div>

        {/* Cream petal accent — mid-left */}
        <div
          className="absolute pointer-events-none hidden xl:block"
          style={{ top: '45%', left: '-10px', zIndex: 5, transform: 'translateY(-50%)' }}
        >
          <PetalAccent color="#D8DDA4" size={90} opacity={0.28} />
        </div>

        {/* Content — z-10 */}
        <div className="max-w-7xl mx-auto relative" style={{ zIndex: 10 }}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <RetroFlower color="#D45113" size={20} opacity={1} petals={6} />
                <p
                  className="text-xs tracking-[0.35em] uppercase"
                  style={{ color: '#D45113', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
                >
                  Notre histoire
                </p>
              </div>
              <h2
                className="mb-5"
                style={{
                  color: '#813405',
                  fontFamily: "'Playfair Display', 'Libre Baskerville', Georgia, serif",
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  lineHeight: 1.12,
                  fontWeight: 700,
                }}
              >
                Une nouvelle façon de créer
              </h2>
              <div className="flex items-center gap-2 mb-7">
                <div className="h-1 w-16 rounded-full" style={{ backgroundColor: '#F9A003' }} />
                <div className="h-1 w-5 rounded-full" style={{ backgroundColor: '#D45113' }} />
              </div>
              <p
                className="mb-5"
                style={{ color: 'rgba(129,52,5,0.70)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.85 }}
              >
                KOUNDI transforme les matières en pièces uniques. Née d'une vision audacieuse mêlant artisanat africain et design contemporain, chaque création raconte une histoire — celle des mains qui l'ont façonnée, des tissus qui ont voyagé, des matières qui ont trouvé une seconde vie.
              </p>
              <p
                className="mb-10"
                style={{ color: 'rgba(129,52,5,0.70)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.85 }}
              >
                Nous croyons que la mode peut être à la fois belle, engagée et accessible. Chaque pièce est une œuvre d'art fonctionnelle, conçue pour durer et pour vous distinguer.
              </p>

              {/* Values */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Star, label: 'Artisanat', sub: 'Fait main avec soin' },
                  { icon: Leaf, label: 'Durable', sub: 'Matières récupérées' },
                  { icon: Recycle, label: 'Upcyclé', sub: 'Seconde vie' },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="text-center">
                    <div
                      className="rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{
                        backgroundColor: 'rgba(249,160,3,0.10)',
                        width: '52px',
                        height: '52px',
                        border: '1.5px solid rgba(212,81,19,0.14)',
                      }}
                    >
                      <Icon size={20} style={{ color: '#D45113' }} />
                    </div>
                    <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 700 }}>
                      {label}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'rgba(129,52,5,0.52)', fontFamily: "'DM Sans', Arial, sans-serif" }}>
                      {sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              {/* Rings accent behind image — decorative, still z-5 */}
              <div className="absolute -top-8 -left-8 pointer-events-none hidden lg:block" style={{ zIndex: 5 }}>
                <ConcentricRings color="#F9A003" size={160} opacity={0.20} />
              </div>

              <div
                className="rounded-3xl overflow-hidden relative"
                style={{ aspectRatio: '4/5', zIndex: 6, boxShadow: '0 24px 60px rgba(129,52,5,0.18)' }}
              >
                <img src={brandSectionImg} alt="KOUNDI artisanat" className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(129,52,5,0.30))' }}
                />
              </div>

              {/* Stat card — arrondi vert */}
              <div
                className="absolute -bottom-6 -left-6 p-5 rounded-full shadow-2xl flex flex-col items-center justify-center"
                style={{
                  backgroundColor: '#606C38',
                  color: '#FBF7F0',
                  width: '150px',
                  height: '150px',
                  border: '2px solid rgba(249,160,3,0.22)',
                  zIndex: 8,
                }}
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  <RetroFlower color="#F9A003" size={16} opacity={0.9} petals={6} />
                  <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: '1.7rem', lineHeight: 1 }}>
                    100%
                  </p>
                </div>
                <p
                  className="text-xs text-center mt-1"
                  style={{ color: 'rgba(251,247,240,0.82)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.45 }}
                >
                  fait main &<br />matières<br />recyclées
                </p>
              </div>

              {/* Gold accent dot */}
              <div
                className="absolute -top-5 -right-5 w-14 h-14 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#F9A003', boxShadow: '0 4px 18px rgba(249,160,3,0.45)', zIndex: 8 }}
              >
                <RetroFlower color="#813405" size={34} opacity={0.9} petals={6} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionAccent />

      {/* ═══════════════════════════════════════════
          FEATURED PRODUCTS
      ════════════════════════════════════════════ */}
      <section
        ref={productsRef}
        className="py-24 px-4 relative overflow-hidden"
        style={{ backgroundColor: '#F3F4E8' }}
      >
        {/* ── Foreground shapes at corners — z-5 ── */}

        {/* Brown 8-petal flower — top-right */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-60px', right: '-60px', zIndex: 5 }}
        >
          <RetroFlower color="#813405" size={240} opacity={0.16} petals={8} />
        </div>

        {/* Sage 6-petal flower — bottom-left */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '-50px', left: '-50px', zIndex: 5 }}
        >
          <RetroFlower color="#606C38" size={220} opacity={0.18} petals={6} />
        </div>

        {/* Orange concentric rings — top-left */}
        <div
          className="absolute pointer-events-none hidden xl:block"
          style={{ top: '-30px', left: '-30px', zIndex: 5 }}
        >
          <ConcentricRings color="#D45113" size={160} opacity={0.18} />
        </div>

        {/* Gold petal — bottom-right edge */}
        <div
          className="absolute pointer-events-none hidden xl:block"
          style={{ bottom: '30px', right: '-10px', zIndex: 5 }}
        >
          <PetalAccent color="#F9A003" size={80} opacity={0.22} />
        </div>

        {/* Content — z-10 */}
        <div className="max-w-7xl mx-auto relative" style={{ zIndex: 10 }}>
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-10" style={{ backgroundColor: 'rgba(212,81,19,0.35)' }} />
              <RetroFlower color="#D45113" size={18} opacity={0.9} petals={6} />
              <p
                className="text-xs tracking-[0.35em] uppercase"
                style={{ color: '#D45113', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
              >
                Collection
              </p>
              <RetroFlower color="#D45113" size={18} opacity={0.9} petals={6} />
              <div className="h-px w-10" style={{ backgroundColor: 'rgba(212,81,19,0.35)' }} />
            </div>
            <h2
              style={{
                color: '#813405',
                fontFamily: "'Playfair Display', 'Libre Baskerville', Georgia, serif",
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                fontWeight: 700,
              }}
            >
              Nos créations
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-0.5 w-6 rounded-full" style={{ backgroundColor: '#F9A003' }} />
              <div className="h-0.5 w-14 rounded-full" style={{ backgroundColor: '#F9A003' }} />
              <div className="h-0.5 w-6 rounded-full" style={{ backgroundColor: '#F9A003' }} />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              to="/boutique"
              className="inline-flex items-center gap-3 px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl text-sm tracking-wide"
              style={{
                backgroundColor: '#813405',
                color: '#FBF7F0',
                fontFamily: "'DM Sans', Arial, sans-serif",
                fontWeight: 600,
                boxShadow: '0 4px 20px rgba(129,52,5,0.22)',
              }}
            >
              Voir toute la collection
            </Link>
          </div>
        </div>
      </section>

      <SectionAccent />

      {/* ════════════════════════════════════════════
          GROOVY MARQUEE
      ════════════════════════════════════════════ */}
      <section
        className="py-5 overflow-hidden relative"
        style={{ backgroundColor: '#D45113' }}
      >
        {/* Foreground flower accents — z-5, at edges */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '50%', right: '-15px', zIndex: 5, transform: 'translateY(-50%)' }}
        >
          <RetroFlower color="#FBF7F0" size={60} opacity={0.22} petals={8} />
        </div>
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '50%', left: '-15px', zIndex: 5, transform: 'translateY(-50%)' }}
        >
          <RetroFlower color="#F9A003" size={50} opacity={0.28} petals={6} />
        </div>

        <div
          className="flex gap-8 whitespace-nowrap relative"
          style={{ animation: 'marquee 18s linear infinite', zIndex: 10 }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-sm tracking-widest uppercase"
              style={{ color: '#FBF7F0', fontFamily: "'DM Sans', Arial, sans-serif" }}
            >
              ✦ Made to be different &nbsp;&nbsp; ✦ Artisanat africain &nbsp;&nbsp; ✦ Upcycling &nbsp;&nbsp; ✦ Fait main &nbsp;&nbsp;
            </span>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      </section>

      <SectionAccent />

      {/* ════════════════════════════════════════════
          WASTE SUBMISSION CTA
      ════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ backgroundColor: '#FBF7F0' }}>

        {/* ── Foreground shapes — z-5 ── */}

        {/* Cream/sage blob — top-right of section */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-20px', right: '-20px', zIndex: 5, width: '300px', height: '300px' }}
        >
          <OrganicBlob color="#D8DDA4" opacity={0.55} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Orange blob — bottom-left of section */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '-20px', left: '-20px', zIndex: 5, width: '260px', height: '260px' }}
        >
          <OrganicBlob2 color="#D45113" opacity={0.14} style={{ width: '100%', height: '100%' }} />
        </div>

        {/* Content + card — z-10 */}
        <div className="max-w-4xl mx-auto relative" style={{ zIndex: 10 }}>
          <div
            className="rounded-3xl p-10 lg:p-16 relative overflow-hidden text-center"
            style={{
              backgroundColor: '#606C38',
              boxShadow: '0 24px 64px rgba(96,108,56,0.35)',
            }}
          >
            {/* Foreground decorative shapes on the card corners — z-5 within card */}
            <div className="absolute -top-12 -right-12 pointer-events-none" style={{ zIndex: 5 }}>
              <RetroFlower color="#D8DDA4" size={240} opacity={0.22} petals={8} />
            </div>
            <div
              className="absolute -bottom-12 -left-12 pointer-events-none"
              style={{ zIndex: 5, transform: 'rotate(22deg)' }}
            >
              <RetroFlower color="#F9A003" size={210} opacity={0.20} petals={6} />
            </div>
            {/* Small rings — top-left inside card */}
            <div className="absolute top-6 left-6 pointer-events-none hidden lg:block" style={{ zIndex: 5 }}>
              <ConcentricRings color="#FBF7F0" size={90} opacity={0.18} />
            </div>
            {/* Small rings — bottom-right inside card */}
            <div className="absolute bottom-6 right-6 pointer-events-none hidden lg:block" style={{ zIndex: 5 }}>
              <ConcentricRings color="#F9A003" size={70} opacity={0.20} />
            </div>

            {/* Card content — z-10 */}
            <div className="relative" style={{ zIndex: 10 }}>
              <div className="flex items-center justify-center gap-3 mb-5">
                <RetroFlower color="rgba(251,247,240,0.50)" size={18} opacity={1} petals={6} />
                <p
                  className="text-xs tracking-[0.35em] uppercase"
                  style={{ color: 'rgba(251,247,240,0.72)', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
                >
                  Économie circulaire
                </p>
                <RetroFlower color="rgba(251,247,240,0.50)" size={18} opacity={1} petals={6} />
              </div>
              <h2
                className="mb-5"
                style={{
                  color: '#FBF7F0',
                  fontFamily: "'Playfair Display', 'Libre Baskerville', Georgia, serif",
                  fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                  fontWeight: 700,
                  lineHeight: 1.2,
                }}
              >
                Donnez une seconde vie<br />à vos matières
              </h2>
              <div className="flex items-center justify-center gap-2 mb-7">
                <div className="h-0.5 w-8 rounded-full" style={{ backgroundColor: 'rgba(249,160,3,0.55)' }} />
                <div className="h-0.5 w-14 rounded-full" style={{ backgroundColor: 'rgba(249,160,3,0.55)' }} />
                <div className="h-0.5 w-8 rounded-full" style={{ backgroundColor: 'rgba(249,160,3,0.55)' }} />
              </div>
              <p
                className="mb-10 max-w-xl mx-auto"
                style={{ color: 'rgba(251,247,240,0.82)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.82 }}
              >
                Vous avez des chutes de tissu, des vêtements abîmés, du cuir, du fil ou toute autre matière ? Soumettez-les à KOUNDI et nous leur donnerons une nouvelle vie sous forme de créations uniques.
              </p>
              <Link
                to="/soumettre"
                className="inline-flex items-center gap-3 px-9 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl text-sm tracking-wide"
                style={{
                  backgroundColor: '#F9A003',
                  color: '#813405',
                  fontFamily: "'DM Sans', Arial, sans-serif",
                  fontWeight: 700,
                  boxShadow: '0 4px 20px rgba(249,160,3,0.38)',
                }}
              >
                <Recycle size={18} />
                Soumettre vos matires
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionAccent />

      {/* ════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════ */}
      <section
        className="py-20 px-4 relative overflow-hidden"
        style={{ backgroundColor: '#F3F4E8' }}
      >
        {/* ── Foreground shapes at edges — z-5 ── */}

        {/* Orange flower — top-right */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ top: '-50px', right: '-50px', zIndex: 5 }}
        >
          <RetroFlower color="#D45113" size={200} opacity={0.18} petals={8} />
        </div>

        {/* Gold concentric rings — bottom-left */}
        <div
          className="absolute pointer-events-none hidden lg:block"
          style={{ bottom: '-40px', left: '-40px', zIndex: 5 }}
        >
          <ConcentricRings color="#F9A003" size={180} opacity={0.20} />
        </div>

        {/* Brown petal — mid-right edge */}
        <div
          className="absolute pointer-events-none hidden xl:block"
          style={{ top: '50%', right: '-8px', zIndex: 5, transform: 'translateY(-50%)' }}
        >
          <PetalAccent color="#813405" size={80} opacity={0.14} />
        </div>

        {/* Content — z-10 */}
        <div className="max-w-5xl mx-auto relative" style={{ zIndex: 10 }}>
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <RetroFlower color="#F9A003" size={20} opacity={0.9} petals={6} />
              <p
                className="text-xs tracking-[0.35em] uppercase"
                style={{ color: '#606C38', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
              >
                Témoignages
              </p>
              <RetroFlower color="#F9A003" size={20} opacity={0.9} petals={6} />
            </div>
            <h2
              style={{
                color: '#813405',
                fontFamily: "'Playfair Display', 'Libre Baskerville', Georgia, serif",
                fontSize: 'clamp(1.5rem, 3vw, 2.1rem)',
                fontWeight: 700,
              }}
            >
              Ce que disent nos clients
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-0.5 w-5 rounded-full" style={{ backgroundColor: '#F9A003' }} />
              <div className="h-0.5 w-12 rounded-full" style={{ backgroundColor: '#F9A003' }} />
              <div className="h-0.5 w-5 rounded-full" style={{ backgroundColor: '#F9A003' }} />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Aminata K.', text: 'Des pièces vraiment uniques ! Mon tote bag patchwork attire tous les regards. La qualité est impeccable.', rating: 5 },
              { name: 'Moussa D.', text: "J'adore l'initiative d'upcycling. En plus d'être beau, le produit a une vraie histoire. Je recommande vivement !", rating: 5 },
              { name: 'Fatou S.', text: 'Les porte-clés crochetés sont adorables. Un beau cadeau original qui vient de chez nous. Bravo KOUNDI !', rating: 5 },
            ].map((review, i) => (
              <div
                key={i}
                className="p-7 rounded-2xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  backgroundColor: 'white',
                  border: '1px solid rgba(129,52,5,0.07)',
                  boxShadow: '0 4px 18px rgba(129,52,5,0.07)',
                }}
              >
                {/* Small foreground flower corner on each card */}
                <div className="absolute -top-4 -right-4 pointer-events-none" style={{ zIndex: 5 }}>
                  <RetroFlower color="#F9A003" size={60} opacity={0.20} petals={6} />
                </div>

                <div className="flex gap-1 mb-4" style={{ position: 'relative', zIndex: 10 }}>
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={14} fill="#F9A003" style={{ color: '#F9A003' }} />
                  ))}
                </div>
                <div className="w-6 h-0.5 mb-3 rounded-full" style={{ backgroundColor: '#D45113', position: 'relative', zIndex: 10 }} />
                <p
                  className="mb-5 text-sm leading-relaxed italic"
                  style={{
                    color: 'rgba(129,52,5,0.70)',
                    fontFamily: "'Libre Baskerville', Georgia, serif",
                    position: 'relative',
                    zIndex: 10,
                  }}
                >
                  "{review.text}"
                </p>
                <div className="flex items-center gap-2" style={{ position: 'relative', zIndex: 10 }}>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs"
                    style={{ backgroundColor: 'rgba(249,160,3,0.14)', color: '#813405', fontWeight: 700 }}
                  >
                    {review.name[0]}
                  </div>
                  <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 700 }}>
                    {review.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}