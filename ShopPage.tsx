import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { Search, SlidersHorizontal, Grid, List, X, ChevronDown } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, categories, formatPrice } from '../data/products';
import { useApp } from '../context/AppContext';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const { searchQuery, setSearchQuery } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(50000);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [localSearch, setLocalSearch] = useState(searchQuery || searchParams.get('q') || '');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setLocalSearch(q);
  }, [searchParams]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = products
    .filter(p => selectedCategory === 'Tous' || p.category === selectedCategory)
    .filter(p => p.price >= priceMin && p.price <= priceMax)
    .filter(p => {
      if (!localSearch) return true;
      return p.name.toLowerCase().includes(localSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(localSearch.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(localSearch.toLowerCase()));
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return b.id - a.id;
      return a.id - b.id;
    });

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      {/* Page header */}
      <div
        className="py-12 px-4 text-center"
        style={{ backgroundColor: '#813405' }}
      >
        <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: '#F9A003', fontFamily: "'DM Sans', sans-serif" }}>
          Nos créations
        </p>
        <h1
          style={{
            color: '#FBF7F0',
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          }}
        >
          La Boutique
        </h1>
        <p className="mt-3 text-sm" style={{ color: 'rgba(251,247,240,0.7)', fontFamily: "'DM Sans', sans-serif" }}>
          {products.length} créations artisanales uniques
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 min-w-52 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#813405' }} />
            <input
              type="text"
              placeholder="Rechercher une création..."
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm outline-none border"
              style={{
                borderColor: 'rgba(129,52,5,0.2)',
                color: '#813405',
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: 'white',
              }}
            />
            {localSearch && (
              <button className="absolute right-3 top-1/2 -translate-y-1/2" onClick={() => setLocalSearch('')}>
                <X size={14} style={{ color: '#813405' }} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="appearance-none pl-4 pr-8 py-2.5 rounded-full text-sm outline-none border cursor-pointer"
              style={{
                borderColor: 'rgba(129,52,5,0.2)',
                color: '#813405',
                fontFamily: "'DM Sans', sans-serif",
                backgroundColor: 'white',
              }}
            >
              <option value="popular">Les plus populaires</option>
              <option value="newest">Nouveautés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#813405' }} />
          </div>

          {/* Layout toggle */}
          <div className="flex rounded-full overflow-hidden border" style={{ borderColor: 'rgba(129,52,5,0.2)' }}>
            {(['grid', 'list'] as const).map(l => (
              <button
                key={l}
                onClick={() => setLayout(l)}
                className="p-2.5 transition-colors"
                style={{
                  backgroundColor: layout === l ? '#813405' : 'white',
                  color: layout === l ? '#FBF7F0' : '#813405',
                }}
              >
                {l === 'grid' ? <Grid size={16} /> : <List size={16} />}
              </button>
            ))}
          </div>

          {/* Filter toggle (mobile) */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm lg:hidden"
            style={{
              borderColor: 'rgba(129,52,5,0.2)',
              color: '#813405',
              fontFamily: "'DM Sans', sans-serif",
              backgroundColor: 'white',
            }}
          >
            <SlidersHorizontal size={16} />
            Filtres
          </button>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="px-4 py-2 rounded-full text-sm transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: selectedCategory === cat ? '#813405' : 'white',
                color: selectedCategory === cat ? '#FBF7F0' : '#813405',
                border: '1px solid rgba(129,52,5,0.2)',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters (desktop) */}
          <aside className={`hidden lg:block w-64 flex-shrink-0`}>
            <div
              className="sticky top-24 rounded-2xl p-6"
              style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.1)' }}
            >
              <h3
                className="mb-5 tracking-wide"
                style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
              >
                Filtres
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}>
                  Catégories
                </p>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className="w-full text-left text-sm py-1.5 px-3 rounded-lg transition-colors"
                      style={{
                        backgroundColor: selectedCategory === cat ? 'rgba(129,52,5,0.1)' : 'transparent',
                        color: selectedCategory === cat ? '#813405' : 'rgba(129,52,5,0.6)',
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: selectedCategory === cat ? 600 : 400,
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="mb-6">
                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}>
                  Budget
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                      Min: {formatPrice(priceMin)}
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={50000}
                      step={500}
                      value={priceMin}
                      onChange={e => setPriceMin(Math.min(Number(e.target.value), priceMax - 500))}
                      className="w-full accent-[#D45113]"
                    />
                  </div>
                  <div>
                    <label className="text-xs mb-1 block" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                      Max: {formatPrice(priceMax)}
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={50000}
                      step={500}
                      value={priceMax}
                      onChange={e => setPriceMax(Math.max(Number(e.target.value), priceMin + 500))}
                      className="w-full accent-[#D45113]"
                    />
                  </div>
                </div>
              </div>

              {/* Reset */}
              <button
                onClick={() => {
                  setSelectedCategory('Tous');
                  setPriceMin(0);
                  setPriceMax(50000);
                  setLocalSearch('');
                }}
                className="w-full py-2 text-sm rounded-full border transition-colors"
                style={{
                  borderColor: 'rgba(129,52,5,0.3)',
                  color: '#813405',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Réinitialiser
              </button>
            </div>
          </aside>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
              <div className="absolute right-0 top-0 bottom-0 w-72 p-6 overflow-y-auto" style={{ backgroundColor: '#FBF7F0' }}>
                <div className="flex items-center justify-between mb-6">
                  <h3 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>Filtres</h3>
                  <button onClick={() => setSidebarOpen(false)}><X style={{ color: '#813405' }} /></button>
                </div>
                <div className="mb-5">
                  <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}>Catégories</p>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => { setSelectedCategory(cat); setSidebarOpen(false); }}
                        className="w-full text-left text-sm py-1.5 px-3 rounded-lg"
                        style={{
                          backgroundColor: selectedCategory === cat ? 'rgba(129,52,5,0.1)' : 'transparent',
                          color: selectedCategory === cat ? '#813405' : 'rgba(129,52,5,0.6)',
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-4xl mb-4">🔍</p>
                <p style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>Aucun produit trouvé</p>
                <p className="text-sm mt-2" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                  Essayez d'autres critères de recherche
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm mb-4" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                  {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
                </p>
                {layout === 'grid' ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filtered.map(p => (
                      <ProductCard key={p.id} product={p} layout="grid" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filtered.map(p => (
                      <ProductCard key={p.id} product={p} layout="list" />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
