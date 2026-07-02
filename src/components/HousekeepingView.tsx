import React, { useState } from 'react';
import { Check, FlameKindling, ShieldAlert, Sparkles, RefreshCw, UserCheck } from 'lucide-react';
import { Chambre, RoomType } from '../types';

interface HousekeepingViewProps {
  chambres: Chambre[];
  onToggleChambreAvailability: (id: string) => void;
}

export default function HousekeepingView({ chambres, onToggleChambreAvailability }: HousekeepingViewProps) {
  const stafflist = ['Elena Rostova', 'Jean-Paul G.', 'Sofia Loren', 'Marc Antoine'];

  // Columns:
  // - Dirty (Bloquée / Disponible = false)
  // - In Progress (Simulated status or can be toggled)
  // - Ready (Disponible / Disponible = true)
  // - Inspected (Taux de passage validé)

  // We can represent rooms in these categories. If c.disponible is true, they are "Ready" or "Inspected".
  // If false, they are "Dirty" or "In Progress". Users can click cards to toggle status!
  const dirtyRooms = chambres.filter(c => !c.disponible);
  const readyRooms = chambres.filter(c => c.disponible);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Supervision de la Gouvernance & Ménage
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Suivi en colonne Kanban des nettoyages de chambres, assignation des étages et inspection technique.
        </p>
      </div>

      {/* KPI mini review */}
      <div className="grid grid-cols-3 gap-6 bg-white p-4 border border-slate-200/85 rounded-xl text-slate-850">
        <div className="text-center">
          <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase">CHAMBRES PROPRES</span>
          <span className="text-xl font-serif font-semibold text-emerald-600">{readyRooms.length}</span>
        </div>
        <div className="text-center border-x border-slate-100">
          <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase">À NETTOYER / EN COURS</span>
          <span className="text-xl font-serif font-semibold text-rose-500">{dirtyRooms.length}</span>
        </div>
        <div className="text-center">
          <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase">TAUX DE CONFORMITÉ</span>
          <span className="text-xl font-serif font-semibold text-[#D4AF37]">
            {chambres.length > 0 ? ((readyRooms.length / chambres.length) * 100).toFixed(0) : 0}%
          </span>
        </div>
      </div>

      {/* Columns Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Column 1: A nettoyer (Dirty) */}
        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="text-xs font-bold text-rose-600 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              À Nettoyer ({dirtyRooms.length})
            </h3>
            <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
              Prioritaire
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[400px] pr-1">
            {dirtyRooms.length === 0 ? (
              <p className="text-[10px] text-slate-400 font-mono text-center py-6">
                Chambres au carré. Aucune en attente.
              </p>
            ) : (
              dirtyRooms.map((room, index) => (
                <div 
                  key={room.id}
                  className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 hover:border-slate-400 transition-all cursor-pointer group"
                  onClick={() => onToggleChambreAvailability(room.id)}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-serif font-bold text-slate-800 text-sm">Ch: {room.numero}</span>
                    <span className="bg-slate-50 text-slate-500 border text-[9px] font-bold font-mono px-1.5 py-0.5 rounded-sm">
                      {room.type}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-serif italic mt-1.5 flex items-center gap-1">
                    Gouvernante assignable: <span className="font-sans font-semibold text-slate-600">{stafflist[index % stafflist.length]}</span>
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-between text-[10px]">
                    <span className="text-rose-500 font-bold font-mono uppercase bg-rose-50 px-2 py-0.5 rounded-sm">Dirty status</span>
                    <span className="text-blue-500 font-semibold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Marquer Prête <Check className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 2: Nettoyage en cours (In Progress Simulation) */}
        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="text-xs font-bold text-amber-600 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              Ménage En Cours (Simulé)
            </h3>
            <span className="bg-amber-50 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
              Actif
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[400px]">
            {/* We will mock 1 active room for the aesthetic, or keep list clear */}
            <div className="bg-white p-4 rounded-xl shadow-xs border border-amber-200 hover:border-amber-400 transition-all cursor-pointer group">
              <div className="flex justify-between items-start">
                <span className="font-serif font-bold text-slate-800 text-sm">Ch: 108</span>
                <span className="bg-slate-50 text-slate-500 border text-[9px] font-bold font-mono px-1.5 py-0.5 rounded-sm">
                  DOUBLE
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-serif italic mt-1.5">
                Valet assigné: <span className="font-sans font-semibold text-slate-600">Jean-Paul G.</span>
              </p>
              
              <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-between text-[10px]">
                <span className="text-amber-500 font-bold font-mono uppercase bg-amber-50 px-2 py-0.5 rounded-sm">En cours...</span>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 font-mono text-center py-6">
              Aucun autre hébergement en cours de lavage.
            </p>
          </div>
        </div>

        {/* Column 3: Prêtes & Inspectées (Ready & Clean) */}
        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <h3 className="text-xs font-bold text-emerald-600 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              Prêtes & Inspectées ({readyRooms.length})
            </h3>
            <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
              Validé
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[400px] pr-1">
            {readyRooms.length === 0 ? (
              <p className="text-[10px] text-slate-400 font-mono text-center py-6">
                Aucune chambre n'est validée propre aujourd'hui.
              </p>
            ) : (
              readyRooms.map((room) => (
                <div 
                  key={room.id}
                  className="bg-white p-4 rounded-xl shadow-xs border border-slate-150 hover:border-slate-350 transition-all cursor-pointer group"
                  onClick={() => onToggleChambreAvailability(room.id)}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-serif font-bold text-slate-800 text-sm">Ch: {room.numero}</span>
                    <span className="bg-slate-50 text-slate-500 border text-[9px] font-bold font-mono px-1.5 py-0.5 rounded-sm">
                      {room.type}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-serif italic mt-1.5">
                    Tarif d'attribution: <span className="font-sans font-semibold text-slate-600">{room.prixNuit} € / nuit</span>
                  </p>
                  
                  <div className="mt-3 pt-2 border-t border-slate-50 flex items-center justify-between text-[10px]">
                    <span className="text-emerald-500 font-bold font-mono uppercase bg-emerald-50 px-2 py-0.5 rounded-sm">Inspectée OK</span>
                    <span className="text-rose-500 font-semibold flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      Bloquer chambre <UserCheck className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
