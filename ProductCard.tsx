import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ShoppingBag, Eye, Check, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../context/AppContext';
import { formatPrice } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const { addToCart } = useApp();
  const [added, setAdded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (layout === 'list') {
    return (
      <div
        className="flex gap-4 rounded-2xl p-4 transition-all duration-300"
        style={{
          backgroundColor: 'white',
          border: '1px solid rgba(129,52,5,0.1)',
          boxShadow: '0 2px 12px rgba(129,52,5,0.05)',
        }}
      >
        <Link
          to={`/produit/${product.id}`}
          className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <Link to={`/produit/${product.id}`}>
            <h3
              className="truncate mb-1 transition-colors hover:opacity-80"
              style={{ color: '#813405', fontFamily: "'Libre Baskerville', Georgia, serif" }}
            >
              {product.name}
            </h3>
          </Link>
          <p
            className="text-xs line-clamp-2 mb-3"
            style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', Arial, sans-serif" }}
          >
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span
              className="text-sm"
              style={{ color: '#D45113', fontFamily: "'DM Sans', Arial, sans-serif", fontWeight: 600 }}
            >
              {formatPrice(product.price)}
            </span>
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: added ? '#606C38' : '#813405',
                color: 'white',
                fontFamily: "'DM Sans', Arial, sans-serif",
              }}
            >
              <ShoppingBag size={13} />
              {added ? 'Ajouté !' : 'Ajouter'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl flex flex-col"
      style={{
        backgroundColor: 'white',
        border: '1px solid rgba(129,52,5,0.08)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 40px rgba(129,52,5,0.15)'
          : '0 2px 12px rgba(129,52,5,0.06)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image container */}
      <Link
        to={`/produit/${product.id}`}
        className="relative overflow-hidden"
        style={{ aspectRatio: '3/4' }}
      >
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? 'scale(1.08)' : 'scale(1)' }}
        />

        {/* Gradient overlay always present at bottom */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(129,52,5,0.35), transparent)',
          }}
        />

        {/* Hover overlay with eye button — using button instead of Link to avoid nested <a> */}
        <div
          className="absolute inset-0 flex items-center justify-center transition-all duration-300"
          style={{ backgroundColor: 'rgba(129,52,5,0.4)', opacity: hovered ? 1 : 0 }}
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              navigate(`/produit/${product.id}`);
            }}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-lg"
            style={{
              backgroundColor: 'white',
              color: '#813405',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
            }}
            aria-label="Voir le produit"
          >
            <Eye size={20} />
          </button>
        </div>

        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs"
          style={{
            backgroundColor: 'rgba(251,247,240,0.95)',
            color: '#813405',
            fontFamily: "'DM Sans', Arial, sans-serif",
            backdropFilter: 'blur(4px)',
            fontWeight: 500,
          }}
        >
          {product.category}
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs"
            style={{
              backgroundColor: '#F9A003',
              color: '#813405',
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontWeight: 600,
            }}
          >
            Presque épuisé
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Decorative accent line */}
        <div
          className="w-8 h-0.5 mb-3 rounded-full"
          style={{ backgroundColor: '#F9A003' }}
        />
        <Link to={`/produit/${product.id}`}>
          <h3
            className="mb-1.5 transition-colors hover:opacity-70"
            style={{
              color: '#813405',
              fontFamily: "'Libre Baskerville', Georgia, serif",
              fontSize: '0.95rem',
            }}
          >
            {product.name}
          </h3>
        </Link>
        <p
          className="text-xs mb-4 line-clamp-2 flex-1"
          style={{ color: 'rgba(129,52,5,0.55)', fontFamily: "'DM Sans', Arial, sans-serif", lineHeight: 1.6 }}
        >
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span
              style={{
                color: '#D45113',
                fontFamily: "'DM Sans', Arial, sans-serif",
                fontWeight: 700,
                fontSize: '1rem',
              }}
            >
              {formatPrice(product.price)}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-200 hover:scale-105 hover:shadow-md active:scale-95"
            style={{
              backgroundColor: added ? '#606C38' : '#813405',
              color: 'white',
              fontFamily: "'DM Sans', Arial, sans-serif",
              fontWeight: 500,
            }}
          >
            <ShoppingBag size={14} />
            <span className="hidden sm:inline">{added ? 'Ajouté !' : 'Ajouter au panier'}</span>
            <span className="sm:hidden">{added ? <Check size={12} /> : <Plus size={12} />}</span>
          </button>
        </div>
      </div>
    </div>
  );
}