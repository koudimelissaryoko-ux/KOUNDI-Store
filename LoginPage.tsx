import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import logoImg from 'figma:asset/e42fedfde48c89903b9ef4e99c035d1893c429b7.png';
import flowerImg from 'figma:asset/151e8703cb83d459d88304f765ea57abfe13d212.png';

export function LoginPage() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login form
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Register form
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const from = (location.state as any)?.from || '/';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const ok = await login(loginData.email, loginData.password);
      if (ok) {
        navigate(from);
      } else {
        setError('Email ou mot de passe incorrect. Veuillez réessayer.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (registerData.password !== registerData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (registerData.password.length < 6) {
      setError('Le mot de passe doit faire au moins 6 caractères.');
      return;
    }
    setLoading(true);
    try {
      const ok = await register(
        registerData.firstName,
        registerData.lastName,
        registerData.email,
        registerData.password,
      );
      if (ok) {
        navigate(from);
      } else {
        setError('Un compte existe déjà avec cet email.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ backgroundColor: '#FBF7F0' }}
    >
      {/* Background decor */}
      <div className="fixed top-20 right-0 opacity-5 w-64 h-64 pointer-events-none">
        <img src={flowerImg} alt="" className="w-full h-full object-contain" />
      </div>
      <div className="fixed bottom-0 left-0 opacity-5 w-64 h-64 pointer-events-none" style={{ transform: 'rotate(180deg)' }}>
        <img src={flowerImg} alt="" className="w-full h-full object-contain" />
      </div>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex flex-col items-center gap-3 group">
            <div
              className="w-16 h-16 rounded-full overflow-hidden transition-transform duration-200 group-hover:scale-110"
              style={{ border: '2px solid rgba(129,52,5,0.2)' }}
            >
              <img src={logoImg} alt="KOUNDI" className="w-full h-full object-cover" />
            </div>
            <span
              className="tracking-[0.2em]"
              style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.5rem' }}
            >
              KOUNDI
            </span>
          </Link>
          <p
            className="mt-2 text-sm italic"
            style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'Libre Baskerville', serif" }}
          >
            Made to be different.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-3xl p-8"
          style={{ backgroundColor: 'white', boxShadow: '0 8px 40px rgba(129,52,5,0.1)' }}
        >
          {/* Toggle tabs */}
          <div
            className="flex rounded-full p-1 mb-8"
            style={{ backgroundColor: 'rgba(129,52,5,0.06)' }}
          >
            {[
              { key: 'login', label: 'Se connecter' },
              { key: 'register', label: 'Créer un compte' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setMode(key as 'login' | 'register'); setError(''); }}
                className="flex-1 py-2.5 rounded-full text-sm transition-all duration-200"
                style={{
                  backgroundColor: mode === key ? '#813405' : 'transparent',
                  color: mode === key ? '#FBF7F0' : 'rgba(129,52,5,0.6)',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: mode === key ? 600 : 400,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Error */}
          {error && (
            <div
              className="flex items-center gap-3 p-4 rounded-xl mb-6 text-sm"
              style={{
                backgroundColor: 'rgba(212,81,19,0.08)',
                color: '#D45113',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          {/* Login Form */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  className="block text-sm mb-2"
                  style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}
                >
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="vous@exemple.com"
                  value={loginData.email}
                  onChange={e => setLoginData(d => ({ ...d, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm"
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
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                    Mot de passe
                  </label>
                  <button
                    type="button"
                    className="text-xs transition-colors"
                    style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={loginData.password}
                    onChange={e => setLoginData(d => ({ ...d, password: e.target.value }))}
                    className="w-full px-4 py-3 pr-12 rounded-xl border outline-none text-sm"
                    style={{
                      borderColor: 'rgba(129,52,5,0.2)',
                      color: '#813405',
                      fontFamily: "'DM Sans', sans-serif",
                      backgroundColor: '#FAFAFA',
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: 'rgba(129,52,5,0.4)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-60"
                style={{
                  backgroundColor: '#813405',
                  color: '#FBF7F0',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                {loading ? 'Connexion...' : 'Se connecter'}
              </button>

              <p
                className="text-center text-sm"
                style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}
              >
                Pas encore de compte ?{' '}
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  style={{ color: '#D45113' }}
                >
                  Créer un compte
                </button>
              </p>
            </form>
          )}

          {/* Register Form */}
          {mode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                    Prénom
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aminata"
                    value={registerData.firstName}
                    onChange={e => setRegisterData(d => ({ ...d, firstName: e.target.value }))}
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
                    Nom
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Kouyaté"
                    value={registerData.lastName}
                    onChange={e => setRegisterData(d => ({ ...d, lastName: e.target.value }))}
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

              <div>
                <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="vous@exemple.com"
                  value={registerData.email}
                  onChange={e => setRegisterData(d => ({ ...d, email: e.target.value }))}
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
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Au moins 6 caractères"
                    value={registerData.password}
                    onChange={e => setRegisterData(d => ({ ...d, password: e.target.value }))}
                    className="w-full px-4 py-3 pr-12 rounded-xl border outline-none text-sm"
                    style={{
                      borderColor: 'rgba(129,52,5,0.2)',
                      color: '#813405',
                      fontFamily: "'DM Sans', sans-serif",
                      backgroundColor: '#FAFAFA',
                    }}
                    onFocus={e => { (e.target as HTMLInputElement).style.borderColor = '#D45113'; }}
                    onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ color: 'rgba(129,52,5,0.4)' }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                  Confirmer le mot de passe
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Répétez le mot de passe"
                  value={registerData.confirmPassword}
                  onChange={e => setRegisterData(d => ({ ...d, confirmPassword: e.target.value }))}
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

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-60 mt-2"
                style={{
                  backgroundColor: '#813405',
                  color: '#FBF7F0',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                }}
              >
                {loading ? 'Création du compte...' : 'Créer mon compte'}
              </button>

              <p
                className="text-center text-xs"
                style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}
              >
                En créant un compte, vous acceptez nos{' '}
                <Link to="/cgv" style={{ color: '#D45113' }}>conditions générales</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
