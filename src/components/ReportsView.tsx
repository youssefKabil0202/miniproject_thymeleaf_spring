import React from 'react';
import { BarChart4, TrendingUp, Compass, PieChart, Users, ChevronUp } from 'lucide-react';

export default function ReportsView() {
  const DirectVsOta = [
    { label: 'Canaux Directs Brand (.com / Concierge)', value: 68, color: 'bg-slate-900' },
    { label: 'OTA Commissionnées (Booking, Expedia)', value: 24, color: 'bg-[#D4AF37]' },
    { label: 'Agences de Voyage Virtuoso Luxury', value: 8, color: 'bg-indigo-600' }
  ];

  const Demographics = [
    { country: 'États-Unis (USA)', ratio: 42 },
    { country: 'France (FR)', ratio: 26 },
    { country: 'Royaume-Uni (UK)', ratio: 15 },
    { country: 'Japon (JP)', ratio: 11 },
    { country: 'Autres (Int.)', ratio: 6 }
  ];

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Statistiques, Canaux & Démographie Clientèle
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Rentabilité des canaux de réservation directs, audit des commissions d'intermédiaires, et ventilation des nationalités.
        </p>
      </div>

      {/* Two columns: Direct vs OTA on Left, Demographics on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Direct Channels vs OTA */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-serif font-semibold text-slate-800 text-base flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#D4AF37]" />
              Rapport d'Origine des Réservations (Booking Channels)
            </h3>
            <span className="bg-emerald-50 text-emerald-700 border border-emerald-250/30 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full flex items-center gap-1 uppercase">
              <ChevronUp className="w-3 h-3 text-emerald-600" />
              Direct-First Target
            </span>
          </div>

          <div className="space-y-4">
            {DirectVsOta.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>{item.label}</span>
                  <span className="font-mono text-slate-900 font-bold">{item.value}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className={`${item.color} h-full rounded-full transition-all duration-700 shadow-xs`} 
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl text-xs text-slate-500 leading-relaxed font-serif italic">
            Notre stratégie d'acquisition directe (sans commissions) atteint une part record de 68%. L'encaissement de nuitées directes augmente l'Indice RevPAR global.
          </div>
        </div>

        {/* Demographics Ratio panel */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b pb-3">
            <h3 className="font-serif font-semibold text-slate-800 text-base flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" />
              Vecteurs Démographiques (Pays d'Origine)
            </h3>
            <span className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase">
              Luxury Index
            </span>
          </div>

          <div className="space-y-4">
            {Demographics.map((dem) => (
              <div key={dem.country} className="flex justify-between items-center text-xs pb-3 border-b border-slate-100/50 last:border-0 last:pb-0">
                <span className="font-medium text-slate-700">{dem.country}</span>
                
                <div className="flex items-center space-x-3 w-48 justify-end">
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden shrink-0">
                    <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${dem.ratio}%` }} />
                  </div>
                  <span className="font-mono font-bold text-slate-800 w-10 text-right shrink-0">{dem.ratio}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
