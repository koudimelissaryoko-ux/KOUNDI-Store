import { Link } from 'react-router';
import logoImg from 'figma:asset/e42fedfde48c89903b9ef4e99c035d1893c429b7.png';

export function NotFoundPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: '#FBF7F0' }}
    >
      <div className="text-center max-w-md">
        <div
          className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-6"
          style={{ border: '2px solid rgba(129,52,5,0.2)' }}
        >
          <img src={logoImg} alt="KOUNDI" className="w-full h-full object-cover" />
        </div>
        <h1
          className="mb-2"
          style={{
            color: '#813405',
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 'clamp(4rem, 10vw, 7rem)',
            lineHeight: 1,
          }}
        >
          404
        </h1>
        <p
          className="mb-2"
          style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.2rem' }}
        >
          Page introuvable
        </p>
        <p
          className="mb-8 text-sm"
          style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}
        >
          Cette page n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            backgroundColor: '#813405',
            color: '#FBF7F0',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
          }}
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
