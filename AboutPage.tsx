import { Link } from 'react-router';
import brandGuidelineImg from 'figma:asset/26fca33db82c2365252b1bdc9a00abd57f2121f9.png';
import flowerImg from 'figma:asset/151e8703cb83d459d88304f765ea57abfe13d212.png';
import logoImg from 'figma:asset/e42fedfde48c89903b9ef4e99c035d1893c429b7.png';
import { RetroFlower, ConcentricRings, PetalAccent } from '../components/DecorativeElements';

const VALUE_IMAGES = [
  {
    title: 'Fait main',
    desc: 'Chaque pièce est réalisée à la main avec soin',
    img: 'https://images.unsplash.com/photo-1762955911310-f068a0622703?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMGNyYWZ0JTIwYXJ0aXNhbiUyMGhhbmRzJTIwc2V3aW5nfGVufDF8fHx8MTc3NTQxNTYyN3ww&ixlib=rb-4.1.0&q=80&w=400',
    accent: '#D45113',
  },
  {
    title: 'Upcyclé',
    desc: 'Des matières récupérées et transformées',
    img: 'https://images.unsplash.com/photo-1655682604476-96976c1917fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cGN5Y2xlZCUyMHJlY3ljbGVkJTIwZmFicmljJTIwdGV4dGlsZSUyMHdvcmtzaG9wfGVufDF8fHx8MTc3NTQxNTYyN3ww&ixlib=rb-4.1.0&q=80&w=400',
    accent: '#606C38',
  },
  {
    title: 'Local',
    desc: 'Ancré dans les cultures africaines',
    img: 'https://images.unsplash.com/photo-1769717476866-ac3717d1b314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbG9jYWwlMjBhcnRpc2FuJTIwY3VsdHVyZSUyMHRyYWRpdGlvbnxlbnwxfHx8fDE3NzU0MTU2MzJ8MA&ixlib=rb-4.1.0&q=80&w=400',
    accent: '#813405',
  },
  {
    title: 'Unique',
    desc: 'Chaque création est différente',
    img: 'https://images.unsplash.com/photo-1711352637258-e75a2a6d4f52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlxdWUlMjBoYW5kbWFkZSUyMGpld2VscnklMjBhcnRpc2FuJTIwY3JlYXRpb258ZW58MXx8fHwxNzc1NDE1NjI4fDA&ixlib=rb-4.1.0&q=80&w=400',
    accent: '#F9A003',
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      {/* Hero */}
      <div
        className="relative py-20 px-4 overflow-hidden"
        style={{ backgroundColor: '#813405' }}
      >
        {/* Decorative shapes on hero */}
        <div className="absolute right-0 top-0 opacity-10 w-64 h-64">
          <img src={flowerImg} alt="" className="w-full h-full object-contain" />
        </div>
        <div className="absolute pointer-events-none" style={{ top: '-40px', right: '-40px', zIndex: 2 }}>
          <RetroFlower color="#F9A003" size={260} opacity={0.18} petals={8} />
        </div>
        <div className="absolute pointer-events-none" style={{ bottom: '-25px', left: '-25px', zIndex: 2 }}>
          <ConcentricRings color="#D8DDA4" size={180} opacity={0.20} />
        </div>
        <div className="absolute pointer-events-none hidden lg:block" style={{ top: '50%', left: '-12px', zIndex: 2, transform: 'translateY(-50%)' }}>
          <PetalAccent color="#F9A003" size={80} opacity={0.22} />
        </div>

        <div className="max-w-3xl mx-auto text-center relative" style={{ zIndex: 10 }}>
          <div
            className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-6"
            style={{ border: '2px solid rgba(249,160,3,0.4)' }}
          >
            <img src={logoImg} alt="KOUNDI" className="w-full h-full object-cover" />
          </div>
          <h1
            className="mb-4"
            style={{
              color: '#FBF7F0',
              fontFamily: "'Libre Baskerville', serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            }}
          >
            À propos de KOUNDI
          </h1>
          <p
            className="italic"
            style={{ color: '#F9A003', fontFamily: "'Libre Baskerville', serif", fontSize: '1.1rem' }}
          >
            Made to be different.
          </p>
        </div>
      </div>

      {/* Accent line */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #F9A003 25%, #D45113 50%, #F9A003 75%, transparent)' }} />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <RetroFlower color="#D45113" size={18} opacity={0.9} petals={6} />
              <p className="text-xs tracking-widest uppercase" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                Notre mission
              </p>
            </div>
            <h2
              className="mb-5"
              style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.8rem' }}
            >
              Notre mission
            </h2>
            <p
              className="mb-4 leading-relaxed"
              style={{ color: 'rgba(129,52,5,0.75)', fontFamily: "'DM Sans', sans-serif" }}
            >
              KOUNDI est née d'une conviction : les matières ont une seconde vie à vivre. À travers l'artisanat, nous transformons chutes de tissu, bouteilles, fils et autres matières récupérées en créations uniques qui racontent une histoire.
            </p>
            <p
              className="leading-relaxed"
              style={{ color: 'rgba(129,52,5,0.75)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Notre approche mêle design contemporain inspiré des années 60 et savoir-faire artisanal africain pour produire des pièces à la fois belles, durables et engagées.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: '1', maxWidth: '320px', margin: '0 auto' }}>
            <img src={brandGuidelineImg} alt="KOUNDI brand" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Values — image cards */}
        <div className="mb-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <RetroFlower color="#F9A003" size={18} opacity={0.9} petals={6} />
            <p className="text-xs tracking-widest uppercase" style={{ color: '#606C38', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
              Nos valeurs
            </p>
            <RetroFlower color="#F9A003" size={18} opacity={0.9} petals={6} />
          </div>
          <h2 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.6rem' }}>
            Ce qui nous définit
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {VALUE_IMAGES.map(({ title, desc, img, accent }) => (
            <div
              key={title}
              className="rounded-2xl overflow-hidden relative group cursor-default"
              style={{ border: `2px solid ${accent}22`, boxShadow: '0 4px 18px rgba(129,52,5,0.08)' }}
            >
              {/* Image */}
              <div className="relative" style={{ aspectRatio: '1' }}>
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: `linear-gradient(to bottom, transparent 40%, ${accent}CC 100%)` }}
                />
                {/* Flower badge top-right */}
                <div className="absolute top-2 right-2 pointer-events-none">
                  <RetroFlower color="#FBF7F0" size={32} opacity={0.55} petals={6} />
                </div>
              </div>
              {/* Text */}
              <div className="p-4" style={{ backgroundColor: 'white' }}>
                <h4 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>{title}</h4>
                <p className="text-xs mt-1" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="rounded-3xl p-10 text-center relative overflow-hidden"
          style={{ backgroundColor: '#813405' }}
        >
          <div className="absolute pointer-events-none" style={{ top: '-30px', right: '-30px', zIndex: 1 }}>
            <RetroFlower color="#F9A003" size={160} opacity={0.18} petals={8} />
          </div>
          <div className="absolute pointer-events-none" style={{ bottom: '-20px', left: '-20px', zIndex: 1 }}>
            <ConcentricRings color="#D8DDA4" size={130} opacity={0.18} />
          </div>
          <div className="relative" style={{ zIndex: 10 }}>
            <h3
              className="mb-4"
              style={{ color: '#FBF7F0', fontFamily: "'Libre Baskerville', serif", fontSize: '1.5rem' }}
            >
              Rejoignez le mouvement
            </h3>
            <p
              className="mb-6 max-w-md mx-auto"
              style={{ color: 'rgba(251,247,240,0.8)', fontFamily: "'DM Sans', sans-serif" }}
            >
              Découvrez nos créations ou contribuez en soumettant vos matières inutilisées.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/boutique"
                className="px-8 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: '#F9A003', color: '#813405', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
              >
                Voir la boutique
              </Link>
              <Link
                to="/soumettre"
                className="px-8 py-4 rounded-full text-sm border transition-all duration-300 hover:scale-105"
                style={{ borderColor: 'rgba(251,247,240,0.4)', color: '#FBF7F0', fontFamily: "'DM Sans', sans-serif" }}
              >
                Donner vos matières
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}