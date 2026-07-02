import React, { useState } from 'react';
import { Settings, Save, AlertCircle, Sparkles, Building, Percent, ShieldCheck } from 'lucide-react';

export default function SettingsView() {
  const [hotelName, setHotelName] = useState('Mirage Palace - Paris Elite');
  const [vat, setVat] = useState(20);
  const [currency, setCurrency] = useState('EUR (€)');
  const [address, setAddress] = useState('8 Avenue Montaigne, 75008 Paris, France');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Paramètres de l'établissement sauvegardés avec succès !");
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Configuration Générale de l'Établissement
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Ajustez les taux de TVA applicables, la dénomination sociale de la marque et les adresses de facturation.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 border-b pb-3">
            <Building className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-serif font-semibold text-slate-850 text-base">Identité du Palace</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            {/* Hotel Name */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                Nom d'usage de l'hôtel
              </label>
              <input
                type="text"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400 font-sans"
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                Adresse postale de facturation (Folio header)
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400 font-sans"
              />
            </div>

            {/* Tax Rate & Currency Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Taux de Taxe / TVA (%)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={vat}
                    onChange={(e) => setVat(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden pr-8"
                  />
                  <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 text-xs font-mono font-bold">%</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Devise Monétaire
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden"
                >
                  <option value="EUR (€)">Euro (€)</option>
                  <option value="USD ($)">US Dollar ($)</option>
                  <option value="GBP (£)">Pound Sterling (£)</option>
                </select>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-[#D4AF37] px-4 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <Save className="w-4 h-4" />
                Enregistrer les Modifications
              </button>
            </div>
          </form>
        </div>

        {/* Security & System Status card */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
            <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold block">INTÉGRATIONS BACKEND</span>
            <h4 className="font-serif font-semibold text-white text-base">État des Webhooks</h4>
            
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Database Engine MySQL</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold uppercase">Connectée</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Thymeleaf Template Sync</span>
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold uppercase">Connectée</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Spring Security (CSRF)</span>
                <span className="bg-slate-500/10 text-slate-400 border border-slate-500/20 px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold uppercase">Inactive</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 text-amber-900 p-5 rounded-2xl border border-amber-200/60 flex gap-3 text-xs leading-relaxed font-serif italic">
            <AlertCircle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
            <div>
              Pour les environnements de production d'hôtels de luxe, assurez-vous d'injecter vos identifiants d'API de clés de chambres électroniques et de terminaux de paiement de cartes Stripe.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
