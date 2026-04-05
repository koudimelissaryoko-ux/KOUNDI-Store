import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { User, Package, LogOut, Edit3, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

type Tab = 'dashboard' | 'orders' | 'profile';

export function AccountPage() {
  const { user, isLoggedIn, logout, updateProfile } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/connexion');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn || !user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    updateProfile(editData);
    setEditMode(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const statusColors: Record<string, string> = {
    'En cours': '#F9A003',
    'Expédiée': '#D45113',
    'Livrée': '#606C38',
    'Annulée': '#813405',
  };

  const tabs = [
    { key: 'dashboard', label: 'Tableau de bord', icon: User },
    { key: 'orders', label: 'Mes commandes', icon: Package },
    { key: 'profile', label: 'Mon profil', icon: Edit3 },
  ];

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}
            >
              Bonjour, {user.firstName} !
            </h1>
            <p className="text-sm mt-1" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
              Bienvenue dans votre espace KOUNDI
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm transition-all duration-200 hover:scale-105"
            style={{
              borderColor: 'rgba(129,52,5,0.2)',
              color: '#813405',
              fontFamily: "'DM Sans', sans-serif",
              backgroundColor: 'white',
            }}
          >
            <LogOut size={16} />
            Déconnexion
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <div
              className="rounded-2xl p-4 sticky top-24"
              style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
            >
              {/* Avatar */}
              <div className="text-center pb-4 mb-4" style={{ borderBottom: '1px solid rgba(129,52,5,0.08)' }}>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-2 text-xl"
                  style={{ backgroundColor: '#813405', color: '#FBF7F0', fontFamily: "'Libre Baskerville', serif" }}
                >
                  {user.firstName[0]}{user.lastName[0]}
                </div>
                <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                  {user.email}
                </p>
              </div>

              {/* Nav */}
              <nav className="space-y-1">
                {tabs.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key as Tab)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left"
                    style={{
                      backgroundColor: activeTab === key ? 'rgba(129,52,5,0.1)' : 'transparent',
                      color: activeTab === key ? '#813405' : 'rgba(129,52,5,0.6)',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: activeTab === key ? 600 : 400,
                    }}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left mt-2"
                  style={{
                    color: '#D45113',
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <LogOut size={16} />
                  Déconnexion
                </button>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">

            {/* Dashboard */}
            {activeTab === 'dashboard' && (
              <div>
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'Commandes', value: user.orders.length, icon: Package },
                    { label: 'En cours', value: user.orders.filter(o => o.status === 'En cours').length, icon: ShoppingBag },
                    { label: 'Livrées', value: user.orders.filter(o => o.status === 'Livrée').length, icon: Check },
                  ].map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      className="p-5 rounded-2xl text-center"
                      style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
                    >
                      <Icon size={20} className="mx-auto mb-2" style={{ color: '#D45113' }} />
                      <p className="text-2xl" style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>
                        {value}
                      </p>
                      <p className="text-xs mt-1" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Recent orders */}
                <div
                  className="rounded-2xl p-6"
                  style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>
                      Commandes récentes
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-sm"
                      style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Voir tout <ArrowRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
                    </button>
                  </div>

                  {user.orders.length === 0 ? (
                    <div className="text-center py-8">
                      <Package size={32} className="mx-auto mb-3" style={{ color: 'rgba(129,52,5,0.3)' }} />
                      <p className="text-sm" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                        Aucune commande pour le moment
                      </p>
                      <Link
                        to="/boutique"
                        className="mt-4 inline-block text-sm"
                        style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}
                      >
                        Découvrir la boutique <ArrowRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {user.orders.slice(0, 3).map(order => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 rounded-xl"
                          style={{ backgroundColor: 'rgba(251,247,240,0.8)' }}
                        >
                          <div>
                            <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                              {order.id}
                            </p>
                            <p className="text-xs mt-0.5" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                              {new Date(order.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <div className="text-right">
                            <span
                              className="px-3 py-1 rounded-full text-xs"
                              style={{
                                backgroundColor: `${statusColors[order.status]}20`,
                                color: statusColors[order.status],
                                fontFamily: "'DM Sans', sans-serif",
                              }}
                            >
                              {order.status}
                            </span>
                            <p
                              className="text-sm mt-1"
                              style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                            >
                              {formatPrice(order.total)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Orders */}
            {activeTab === 'orders' && (
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                <h2
                  className="mb-6"
                  style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
                >
                  Historique des commandes
                </h2>

                {user.orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package size={48} className="mx-auto mb-4" style={{ color: 'rgba(129,52,5,0.2)' }} />
                    <p style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                      Vous n'avez pas encore passé de commande.
                    </p>
                    <Link
                      to="/boutique"
                      className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm"
                      style={{ backgroundColor: '#813405', color: '#FBF7F0', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      Découvrir la boutique
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.orders.map(order => (
                      <div
                        key={order.id}
                        className="p-5 rounded-xl"
                        style={{ backgroundColor: 'rgba(251,247,240,0.8)', border: '1px solid rgba(129,52,5,0.06)' }}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                              Commande {order.id}
                            </p>
                            <p className="text-xs mt-1" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                              {new Date(order.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <span
                              className="px-3 py-1 rounded-full text-xs block mb-2"
                              style={{
                                backgroundColor: `${statusColors[order.status]}20`,
                                color: statusColors[order.status],
                                fontFamily: "'DM Sans', sans-serif",
                              }}
                            >
                              {order.status}
                            </span>
                            <p
                              style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
                            >
                              {formatPrice(order.total)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile */}
            {activeTab === 'profile' && (
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>
                    Mon profil
                  </h2>
                  {!editMode ? (
                    <button
                      onClick={() => setEditMode(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm"
                      style={{
                        borderColor: 'rgba(129,52,5,0.2)',
                        color: '#813405',
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      <Edit3 size={14} />
                      Modifier
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditMode(false)}
                        className="px-4 py-2 rounded-full border text-sm"
                        style={{
                          borderColor: 'rgba(129,52,5,0.2)',
                          color: 'rgba(129,52,5,0.6)',
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        Annuler
                      </button>
                      <button
                        onClick={handleSaveProfile}
                        className="px-4 py-2 rounded-full text-sm"
                        style={{ backgroundColor: '#813405', color: '#FBF7F0', fontFamily: "'DM Sans', sans-serif" }}
                      >
                        Enregistrer
                      </button>
                    </div>
                  )}
                </div>

                {saved && (
                  <div
                    className="flex items-center gap-2 p-3 rounded-xl mb-5 text-sm"
                    style={{ backgroundColor: 'rgba(96,108,56,0.12)', color: '#606C38', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Check size={16} />
                    Profil mis à jour avec succès !
                  </div>
                )}

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                        Prénom
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          value={editData.firstName}
                          onChange={e => setEditData(d => ({ ...d, firstName: e.target.value }))}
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
                      ) : (
                        <p
                          className="px-4 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: 'rgba(251,247,240,0.8)', color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {user.firstName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                        Nom
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          value={editData.lastName}
                          onChange={e => setEditData(d => ({ ...d, lastName: e.target.value }))}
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
                      ) : (
                        <p
                          className="px-4 py-3 rounded-xl text-sm"
                          style={{ backgroundColor: 'rgba(251,247,240,0.8)', color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {user.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Adresse e-mail
                    </label>
                    {editMode ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={e => setEditData(d => ({ ...d, email: e.target.value }))}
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
                    ) : (
                      <p
                        className="px-4 py-3 rounded-xl text-sm"
                        style={{ backgroundColor: 'rgba(251,247,240,0.8)', color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}