import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { ShoppingBag, ChevronRight, Plus, Minus, ZoomIn, Check, ArrowRight, HandMetal, Recycle, Leaf } from 'lucide-react';
import { products, formatPrice } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setAdded(false);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20" style={{ backgroundColor: '#FBF7F0' }}>
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <h2 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>Produit introuvable</h2>
          <button
            onClick={() => navigate('/boutique')}
            className="mt-6 px-6 py-3 rounded-full text-sm"
            style={{ backgroundColor: '#813405', color: '#FBF7F0', fontFamily: "'DM Sans', sans-serif" }}
          >
            Retour à la boutique
          </button>
        </div>
      </div>
    );
  }

  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <Link to="/" className="transition-colors" style={{ color: 'rgba(129,52,5,0.5)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D45113'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(129,52,5,0.5)'; }}
          >
            Accueil
          </Link>
          <ChevronRight size={14} style={{ color: 'rgba(129,52,5,0.4)' }} />
          <Link to="/boutique" className="transition-colors" style={{ color: 'rgba(129,52,5,0.5)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#D45113'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(129,52,5,0.5)'; }}
          >
            Boutique
          </Link>
          <ChevronRight size={14} style={{ color: 'rgba(129,52,5,0.4)' }} />
          <span style={{ color: '#813405' }}>{product.name}</span>
        </nav>
      </div>

      {/* Product detail */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden cursor-zoom-in relative group"
              style={{ aspectRatio: '4/5', backgroundColor: 'rgba(216,221,164,0.2)' }}
              onClick={() => setZoomed(true)}
            >
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: 'white', color: '#813405' }}
              >
                <ZoomIn size={18} />
              </div>
              {/* Category tag */}
              <div
                className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs"
                style={{ backgroundColor: '#F9A003', color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
              >
                {product.category}
              </div>
            </div>

            {/* Zoom modal */}
            {zoomed && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
                onClick={() => setZoomed(false)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-full max-h-full rounded-2xl object-contain"
                  style={{ maxHeight: '90vh' }}
                />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}
            >
              {product.category}
            </p>
            <h1
              className="mb-4"
              style={{
                color: '#813405',
                fontFamily: "'Libre Baskerville', serif",
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                lineHeight: 1.2,
              }}
            >
              {product.name}
            </h1>

            <div className="mb-6">
              <span
                style={{
                  color: '#D45113',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.75rem',
                }}
              >
                {formatPrice(product.price)}
              </span>
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: product.stock > 5 ? '#606C38' : '#F9A003' }}
              />
              <p className="text-sm" style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif" }}>
                {product.stock > 5 ? 'En stock' : `Plus que ${product.stock} disponible${product.stock > 1 ? 's' : ''}`}
              </p>
            </div>

            {/* Description */}
            <div
              className="p-5 rounded-2xl mb-8"
              style={{ backgroundColor: 'rgba(216,221,164,0.25)', border: '1px solid rgba(129,52,5,0.08)' }}
            >
              <p
                className="leading-relaxed text-sm"
                style={{ color: 'rgba(129,52,5,0.75)', fontFamily: "'DM Sans', sans-serif" }}
              >
                {product.description}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs"
                  style={{
                    backgroundColor: 'rgba(129,52,5,0.08)',
                    color: '#813405',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 mb-4">
              {/* Quantity */}
              <div
                className="flex items-center rounded-full overflow-hidden"
                style={{ border: '1px solid rgba(129,52,5,0.2)', backgroundColor: 'white' }}
              >
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center transition-colors"
                  style={{ color: '#813405' }}
                >
                  <Minus size={16} />
                </button>
                <span
                  className="w-8 text-center text-sm"
                  style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center transition-colors"
                  style={{ color: '#813405' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to cart button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-3 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: added ? '#606C38' : '#813405',
                  color: '#FBF7F0',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                <ShoppingBag size={18} />
                {added ? <><Check size={15} /> Ajouté au panier !</> : 'Ajouter au panier'}
              </button>
            </div>

            {/* Proceed to cart */}
            {added && (
              <Link
                to="/panier"
                className="w-full text-center py-3 rounded-full text-sm border transition-all duration-200 hover:scale-105 inline-flex items-center justify-center gap-2"
                style={{
                  borderColor: '#813405',
                  color: '#813405',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Voir mon panier <ArrowRight size={14} />
              </Link>
            )}

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: HandMetal, label: 'Fait main' },
                { icon: Recycle, label: 'Matières recyclées' },
                { icon: Leaf, label: 'Éco-responsable' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="text-center p-3 rounded-xl"
                  style={{ backgroundColor: 'rgba(216,221,164,0.25)' }}
                >
                  <div className="flex justify-center mb-1">
                    <Icon size={20} style={{ color: '#606C38' }} />
                  </div>
                  <p className="text-xs" style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif" }}>
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-10">
              <h2
                style={{
                  color: '#813405',
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                }}
              >
                Vous aimerez aussi
              </h2>
              <div className="w-12 h-0.5 mx-auto mt-3" style={{ backgroundColor: '#F9A003' }} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}