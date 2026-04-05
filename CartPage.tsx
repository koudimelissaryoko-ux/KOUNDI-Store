import { Link } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Lock, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, isLoggedIn } = useApp();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center" style={{ backgroundColor: '#FBF7F0' }}>
        <div className="text-center px-4">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: 'rgba(129,52,5,0.08)' }}
          >
            <ShoppingBag size={40} style={{ color: 'rgba(129,52,5,0.4)' }} />
          </div>
          <h2
            className="mb-3"
            style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.75rem' }}
          >
            Votre panier est vide
          </h2>
          <p className="mb-8 text-sm" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
            Découvrez nos créations artisanales et ajoutez vos coups de cœur !
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: '#813405',
              color: '#FBF7F0',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Découvrir la boutique
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      <div className="max-w-5xl mx-auto px-4 py-12">
        <h1
          className="mb-8"
          style={{
            color: '#813405',
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          }}
        >
          Mon panier
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 p-5 rounded-2xl transition-all duration-200"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                {/* Thumbnail */}
                <Link to={`/produit/${product.id}`} className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <Link to={`/produit/${product.id}`}>
                        <h3
                          className="text-sm hover:opacity-70 transition-opacity"
                          style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
                        >
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-xs mt-0.5" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                        {product.category}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="p-1.5 rounded-full transition-colors flex-shrink-0 hover:opacity-70"
                      style={{ color: '#D45113' }}
                      aria-label="Supprimer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity */}
                    <div
                      className="flex items-center rounded-full"
                      style={{ border: '1px solid rgba(129,52,5,0.2)' }}
                    >
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center"
                        style={{ color: '#813405' }}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        className="w-7 text-center text-sm"
                        style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center"
                        style={{ color: '#813405' }}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span
                      style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
                    >
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/boutique"
              className="inline-flex items-center gap-2 text-sm mt-4 transition-colors"
              style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D45113'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(129,52,5,0.6)'; }}
            >
              <ArrowLeft size={14} /> Continuer mes achats
            </Link>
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
                Récapitulatif
              </h3>

              {/* Line items */}
              <div className="space-y-3 mb-5">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-sm">
                    <span
                      className="truncate mr-2 flex-1"
                      style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {product.name} ×{quantity}
                    </span>
                    <span style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif", flexShrink: 0 }}>
                      {formatPrice(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="border-t pt-4 mb-6"
                style={{ borderColor: 'rgba(129,52,5,0.1)' }}
              >
                <div className="flex justify-between items-center">
                  <span
                    style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
                  >
                    Total
                  </span>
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
                <p className="text-xs mt-1" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                  Livraison calculée à la commande
                </p>
              </div>

              {isLoggedIn ? (
                <Link
                  to="/commande"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{
                    backgroundColor: '#813405',
                    color: '#FBF7F0',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Procéder au paiement
                  <ArrowRight size={16} />
                </Link>
              ) : (
                <div>
                  <div
                    className="flex items-center gap-2 p-3 rounded-xl mb-4 text-xs"
                    style={{ backgroundColor: 'rgba(249,160,3,0.15)', color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Lock size={14} />
                    Connectez-vous pour finaliser votre commande
                  </div>
                  <Link
                    to="/connexion"
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: '#D45113',
                      color: '#FBF7F0',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    Se connecter
                  </Link>
                </div>
              )}

              {/* Trust */}
              <div className="mt-4 flex items-center justify-center gap-2 text-xs" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                <Lock size={12} />
                Paiement 100% sécurisé
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}