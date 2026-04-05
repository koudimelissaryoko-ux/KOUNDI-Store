import { useState, useRef } from 'react';
import { Upload, CheckCircle, MapPin, Leaf, Recycle, Package } from 'lucide-react';
import flowerImg from 'figma:asset/151e8703cb83d459d88304f765ea57abfe13d212.png';
import {
  RetroFlower,
  OrganicBlob,
  OrganicBlob2,
  ConcentricRings,
  PetalAccent,
} from '../components/DecorativeElements';

const MATERIAL_TYPES = [
  'Chutes de tissu',
  'Vêtements abîmés',
  'Cuir / similicuir',
  'Fil / laine / crochet',
  'Papier / carton',
  'Verre',
  'Perles / boutons',
  'Autre',
];

export function WasteSubmissionPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [form, setForm] = useState({
    materialType: '',
    quantity: '',
    description: '',
    name: '',
    email: '',
    phone: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4" style={{ backgroundColor: '#FBF7F0' }}>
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
            Merci pour votre contribution !
          </h2>
          <p
            className="mb-6"
            style={{ color: 'rgba(129,52,5,0.7)', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7 }}
          >
            Votre demande a bien été envoyée. Notre équipe vous contactera dans les 48h pour organiser la collecte ou la dépose de vos matières.
          </p>
          <div
            className="p-4 rounded-2xl mb-6 text-sm"
            style={{ backgroundColor: 'rgba(96,108,56,0.1)', color: '#606C38', fontFamily: "'DM Sans', sans-serif" }}
          >
            <Leaf size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
            Ensemble, donnons une seconde vie aux matières !
          </div>
          <button
            onClick={() => { setSubmitted(false); setForm({ materialType: '', quantity: '', description: '', name: '', email: '', phone: '' }); setPreview(null); }}
            className="w-full py-4 rounded-full text-sm"
            style={{ backgroundColor: '#813405', color: '#FBF7F0', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
          >
            Soumettre d'autres matières
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: '#FBF7F0' }}>
      {/* Header */}
      <div className="relative py-20 px-4 overflow-hidden" style={{ backgroundColor: '#606C38' }}>

        {/* Decorative shapes on header */}
        <div className="absolute top-0 right-0 opacity-10 w-48 h-48">
          <img src={flowerImg} alt="" className="w-full h-full object-contain" />
        </div>
        <div className="absolute pointer-events-none" style={{ top: '-40px', right: '-40px', zIndex: 2 }}>
          <RetroFlower color="#F9A003" size={280} opacity={0.18} petals={8} />
        </div>
        <div className="absolute pointer-events-none" style={{ bottom: '-30px', left: '-30px', zIndex: 2 }}>
          <ConcentricRings color="#D8DDA4" size={200} opacity={0.22} />
        </div>
        <div className="absolute pointer-events-none hidden lg:block" style={{ top: '50%', left: '-15px', zIndex: 2, transform: 'translateY(-50%)' }}>
          <PetalAccent color="#F9A003" size={90} opacity={0.25} />
        </div>
        <div className="absolute pointer-events-none hidden lg:block" style={{ top: '-20px', left: '35%', zIndex: 2 }}>
          <RetroFlower color="#FBF7F0" size={100} opacity={0.12} petals={6} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative" style={{ zIndex: 10 }}>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: 'rgba(249,160,3,0.2)' }}
          >
            <Recycle size={14} style={{ color: '#F9A003' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#F9A003', fontFamily: "'DM Sans', sans-serif" }}>
              Économie circulaire
            </span>
          </div>
          <h1
            className="mb-4"
            style={{
              color: '#FBF7F0',
              fontFamily: "'Libre Baskerville', serif",
              fontSize: 'clamp(1.8rem, 4vw, 3rem)',
              lineHeight: 1.2,
            }}
          >
            Donnez une seconde vie<br />à vos matières
          </h1>
          <p
            className="max-w-xl mx-auto"
            style={{ color: 'rgba(251,247,240,0.8)', fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7 }}
          >
            Tissu, cuir, fil, verre, papier… KOUNDI transforme vos matières récupérées en créations uniques. Contribuez à l'économie circulaire et au savoir-faire artisanal.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 mt-10">
            {[
              { value: '500+', label: 'kilos upcyclés' },
              { value: '100%', label: 'fait main' },
              { value: '0', label: 'déchet en production' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p style={{ color: '#F9A003', fontFamily: "'Playfair Display', serif", fontSize: '2rem', lineHeight: 1 }}>
                  {stat.value}
                </p>
                <p className="text-xs mt-1" style={{ color: 'rgba(251,247,240,0.7)', fontFamily: "'DM Sans', sans-serif" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accent line */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg, transparent, #F9A003 25%, #D45113 50%, #F9A003 75%, transparent)' }} />

      {/* How it works */}
      <div className="relative overflow-hidden">
        {/* Section decorative elements */}
        <div className="absolute pointer-events-none hidden lg:block" style={{ top: '-20px', right: '-20px', zIndex: 1, width: '260px', height: '260px' }}>
          <OrganicBlob color="#D8DDA4" opacity={0.45} style={{ width: '100%', height: '100%' }} />
        </div>
        <div className="absolute pointer-events-none hidden lg:block" style={{ bottom: '-30px', left: '-30px', zIndex: 1 }}>
          <RetroFlower color="#D45113" size={180} opacity={0.12} petals={6} />
        </div>

        <div className="max-w-4xl mx-auto px-4 py-12 relative" style={{ zIndex: 10 }}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <RetroFlower color="#D45113" size={18} opacity={0.9} petals={6} />
            <p className="text-xs tracking-widest uppercase" style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
              Le processus
            </p>
            <RetroFlower color="#D45113" size={18} opacity={0.9} petals={6} />
          </div>
          <h2
            className="text-center mb-8"
            style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif", fontSize: '1.5rem' }}
          >
            Comment ça marche ?
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { step: '01', icon: Package, title: 'Soumettez', desc: 'Remplissez le formulaire avec les détails de vos matières', color: '#813405' },
              { step: '02', icon: Recycle, title: 'On collecte', desc: 'Notre équipe vous contacte pour organiser la récupération', color: '#D45113' },
              { step: '03', icon: Leaf, title: 'On transforme', desc: 'Vos matières deviennent des créations KOUNDI uniques', color: '#606C38' },
            ].map(({ step, icon: Icon, title, desc, color }) => (
              <div
                key={step}
                className="text-center p-6 rounded-2xl relative overflow-hidden"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)', boxShadow: '0 4px 18px rgba(129,52,5,0.06)' }}
              >
                {/* Tiny corner flower */}
                <div className="absolute -top-3 -right-3 pointer-events-none">
                  <RetroFlower color={color} size={50} opacity={0.15} petals={6} />
                </div>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 relative"
                  style={{ backgroundColor: `${color}15`, border: `2px solid ${color}25` }}
                >
                  <Icon size={22} style={{ color }} />
                </div>
                <p className="text-xs mb-1" style={{ color: '#F9A003', fontFamily: "'DM Sans', sans-serif" }}>
                  Étape {step}
                </p>
                <h3 className="mb-2" style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>
                  {title}
                </h3>
                <p className="text-sm" style={{ color: 'rgba(129,52,5,0.65)', fontFamily: "'DM Sans', sans-serif" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* Form + Location */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div
                className="rounded-2xl p-6 lg:p-8"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                <h3
                  className="mb-6"
                  style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}
                >
                  Soumettre vos matières
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Material type */}
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Type de matière *
                    </label>
                    <select
                      required
                      value={form.materialType}
                      onChange={e => setForm(f => ({ ...f, materialType: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border outline-none text-sm appearance-none"
                      style={{
                        borderColor: 'rgba(129,52,5,0.2)',
                        color: form.materialType ? '#813405' : 'rgba(129,52,5,0.4)',
                        fontFamily: "'DM Sans', sans-serif",
                        backgroundColor: '#FAFAFA',
                      }}
                      onFocus={e => { (e.target as HTMLSelectElement).style.borderColor = '#D45113'; }}
                      onBlur={e => { (e.target as HTMLSelectElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                    >
                      <option value="" disabled>Sélectionner un type...</option>
                      {MATERIAL_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Quantité estimée *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: 2 kg, 5 mètres, 1 sac..."
                      value={form.quantity}
                      onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))}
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

                  {/* Description */}
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Description
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Décrivez vos matières (couleur, état, provenance...)"
                      value={form.description}
                      onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border outline-none text-sm resize-none"
                      style={{
                        borderColor: 'rgba(129,52,5,0.2)',
                        color: '#813405',
                        fontFamily: "'DM Sans', sans-serif",
                        backgroundColor: '#FAFAFA',
                      }}
                      onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = '#D45113'; }}
                      onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(129,52,5,0.2)'; }}
                    />
                  </div>

                  {/* Photo upload */}
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                      Photo (optionnel)
                    </label>
                    <div
                      className="border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 hover:border-orange-400"
                      style={{ borderColor: 'rgba(129,52,5,0.2)', backgroundColor: '#FAFAFA' }}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {preview ? (
                        <div className="relative">
                          <img src={preview} alt="Preview" className="w-full max-h-40 object-cover rounded-lg" />
                          <button
                            type="button"
                            className="mt-2 text-xs"
                            style={{ color: '#D45113', fontFamily: "'DM Sans', sans-serif" }}
                            onClick={e => { e.stopPropagation(); setPreview(null); }}
                          >
                            Supprimer
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload size={28} className="mx-auto mb-2" style={{ color: 'rgba(129,52,5,0.3)' }} />
                          <p className="text-sm" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                            Cliquez pour télécharger une photo
                          </p>
                          <p className="text-xs mt-1" style={{ color: 'rgba(129,52,5,0.35)', fontFamily: "'DM Sans', sans-serif" }}>
                            JPG, PNG • Max 5 Mo
                          </p>
                        </>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>

                  <div className="pt-2 border-t" style={{ borderColor: 'rgba(129,52,5,0.08)' }}>
                    <p className="text-xs mb-4" style={{ color: 'rgba(129,52,5,0.5)', fontFamily: "'DM Sans', sans-serif" }}>
                      Vos coordonnées pour vous recontacter
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                          Nom *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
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
                          Téléphone
                        </label>
                        <input
                          type="tel"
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
                    </div>
                    <div>
                      <label className="block text-sm mb-2" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif" }}>
                        E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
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
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-full text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-60"
                    style={{
                      backgroundColor: '#606C38',
                      color: '#FBF7F0',
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Recycle size={16} />
                        Soumettre mes matières
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Drop-off info */}
            <div className="space-y-4">
              <div
                className="rounded-2xl p-5"
                style={{ backgroundColor: 'white', border: '1px solid rgba(129,52,5,0.08)' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(212,81,19,0.1)' }}
                  >
                    <MapPin size={18} style={{ color: '#D45113' }} />
                  </div>
                  <h4 style={{ color: '#813405', fontFamily: "'Libre Baskerville', serif" }}>
                    Points de dépôt
                  </h4>
                </div>
                <div className="space-y-3">
                  {[
                    { city: 'Abidjan', address: 'Cocody, Rue des Jardins 12', hours: 'Lun-Sam, 9h-18h' },
                    { city: 'Dakar', address: 'Plateau, Avenue Léopold Sédar Senghor', hours: 'Mar-Dim, 10h-19h' },
                  ].map(loc => (
                    <div
                      key={loc.city}
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: 'rgba(251,247,240,0.8)' }}
                    >
                      <p className="text-sm" style={{ color: '#813405', fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                        {loc.city}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'rgba(129,52,5,0.6)', fontFamily: "'DM Sans', sans-serif" }}>
                        {loc.address}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: '#606C38', fontFamily: "'DM Sans', sans-serif" }}>
                        {loc.hours}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What we accept */}
              <div
                className="rounded-2xl p-5"
                style={{ backgroundColor: '#606C38' }}
              >
                <h4 className="mb-3" style={{ color: '#FBF7F0', fontFamily: "'Libre Baskerville', serif" }}>
                  Matières acceptées
                </h4>
                <ul className="space-y-1.5">
                  {MATERIAL_TYPES.slice(0, -1).map(m => (
                    <li key={m} className="flex items-center gap-2 text-sm" style={{ color: 'rgba(251,247,240,0.85)', fontFamily: "'DM Sans', sans-serif" }}>
                      <Leaf size={12} style={{ color: '#F9A003', flexShrink: 0 }} />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}