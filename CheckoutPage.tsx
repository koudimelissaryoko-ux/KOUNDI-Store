import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { CheckCircle, Lock, ChevronRight, PartyPopper } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CheckoutPage() {
  const { cart, cartTotal, isLoggedIn, user, clearCart } = useApp();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: '',
    address: '',
    city: '',
  });

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/connexion', { state: { from: '/commande' } });
    }
  }, [isLoggedIn, navigate]);

  useEffect(() => {
    if (cart.length === 0 && !confirmed) {
      navigate('/panier');
    }
  }, [cart, confirmed, navigate]);

  if (!isLoggedIn) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(res => setTimeout(res, 1500));
    clearCart();
    setConfirmed(true);
    setLoading(false);
    window.scrollTo(0, 0);
  };

  if (confirmed) {
    return (
      <div
        className="min-h-screen pt-20 flex items-center justify-center px-4"
        style={{ backgroundColor: '#FBF7F0' }}
      >
        <div
          className="max-w-md w-full text-center p-10 rounded-3xl"
          style={{ backgroundColor: 'white', boxShadow: '0 8px 40px rgba(129,52,5,0.1)' }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: 'rgba(96,108,56,0.12)' }}
          >
            <CheckCircle size={40} style={{ color: '#606C38' }} />
          </div>
          <h2
            className="mb-3"
            style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.75rem' }}
          >
            Commande confirmée !
          </h2>
          <p
            className="mb-2 text-sm"
            style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Votre commande a bien été prise en compte.
          </p>
          <p
            className="mb-8 text-sm"
            style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif" }}
          >
            Merci {user?.firstName} ! Nous reviendrons vers vous très bientôt. <PartyPopper size={16} style={{ display: 'inline', verticalAlign: 'middle', color: '#D45113' }} />
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/compte"
              className="w-full py-4 rounded-full text-sm transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: '#813405',
                color: '#FBF7F0',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
              }}
            >
              Voir mes commandes
            </Link>
            <Link
              to="/boutique"
              className="w-full py-3 rounded-full text-sm border transition-colors"
              style={{
                borderColor: 'rgba(129,52,5,0.2)',
                color: '#813405',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <Link to="/panier" style={{ color: 'rgba(129,52,5,0.5)' }}>Panier</Link>
          <ChevronRight size={14} style={{ color: 'rgba(129,52,5,0.4)' }} />
          <span style={{ color: '#813405' }}>Finaliser la commande</span>
        </nav>

        <h1
          className="mb-8"
          style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}
        >
          Finaliser la commande
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div
                className="rounded-2xl p-6 mb-6"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                <h3
                  className="mb-5"
                  style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
                >
                  Informations de livraison
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.firstName}
                      onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                      style={{
                        borderColor: 'rgba(129,52,5,0.2)',
                        color: '#813405',
                        fontFamily: "'DM Sans', sans-serif",
                        backgroundColor: '#FAFAFA',
                      }}
                      onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                      onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.lastName}
                      onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                      style={{
                        borderColor: 'rgba(129,52,5,0.2)',
                        color: '#813405',
                        fontFamily: "'DM Sans', sans-serif",
                        backgroundColor: '#FAFAFA',
                      }}
                      onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                      onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+225 07 XX XX XX XX"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                    style={{
                      borderColor: 'rgba(129,52,5,0.2)',
                      color: '#813405',
                      fontFamily: "'DM Sans', sans-serif",
                      backgroundColor: '#FAFAFA',
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                    Adresse de livraison *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Rue, quartier, numéro..."
                    value={form.address}
                    onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                    style={{
                      borderColor: 'rgba(129,52,5,0.2)',
                      color: '#813405',
                      fontFamily: "'DM Sans', sans-serif",
                      backgroundColor: '#FAFAFA',
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                    Ville *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Abidjan, Dakar, Lomé..."
                    value={form.city}
                    onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border outline-none text-sm"
                    style={{
                      borderColor: 'rgba(129,52,5,0.2)',
                      color: '#813405',
                      fontFamily: "'DM Sans', sans-serif",
                      backgroundColor: '#FAFAFA',
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-3"
                style={{
                  backgroundColor: '#813405',
                  color: '#FBF7F0',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Validation en cours...
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    Valider la commande
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order summary */}
          <div>
            <div
              className="rounded-2xl p-6 sticky top-24"
              style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.1)' }}
            >
              <h3
                className="mb-5"
                style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
              >
                Votre commande
              </h3>

              <div className="space-y-4 mb-5">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 items-center">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs truncate" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                        {product.name}
                      </p>
                      <p className="text-xs" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                        ×{quantity}
                      </p>
                    </div>
                    <span className="text-xs flex-shrink-0" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}>
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="border-t pt-4"
                style={{ borderColor: 'rgba(129,52,5,0.1)' }}
              >
                <div className="flex justify-between items-center">
                  <span style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>Total</span>
                  <span
                    style={{
                      color: '#D45113',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.2rem',
                    }}
                  >
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}