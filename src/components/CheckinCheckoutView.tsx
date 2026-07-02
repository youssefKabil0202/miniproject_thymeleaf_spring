import React, { useMemo } from 'react';
import { LogIn, LogOut, Search, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Chambre, Client, Reservation, ReservationStatus } from '../types';

interface CheckinCheckoutProps {
  reservations: Reservation[];
  chambres: Chambre[];
  clients: Client[];
  onUpdateStatus: (id: string, status: ReservationStatus) => void;
}

export default function CheckinCheckoutView({
  reservations,
  chambres,
  clients,
  onUpdateStatus
}: CheckinCheckoutProps) {
  
  // Arrivals are reservations with CONFIRMED status
  const arrivals = useMemo(() => {
    return reservations.filter(r => r.statut === ReservationStatus.CONFIRMED);
  }, [reservations]);

  // Departures are reservations with CHECKED_IN status
  const departures = useMemo(() => {
    return reservations.filter(r => r.statut === ReservationStatus.CHECKED_IN);
  }, [reservations]);

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Desk des Arrivées & Départs (Check-In / Check-Out)
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Attribuez les clefs et validez les sorties de chambres en un seul clic pour optimiser les flux opérationnels.
        </p>
      </div>

      {/* Two columns layout: Arrivals on LEFT, Departures on RIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Arrivals Block */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-serif font-semibold text-slate-800 text-base flex items-center gap-2">
              <LogIn className="w-5 h-5 text-emerald-500" />
              Arrivées attendues aujourd'hui ({arrivals.length})
            </h3>
            <span className="bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase">
              Check-In Desk
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[500px]">
            {arrivals.length === 0 ? (
              <div className="text-center py-12 text-slate-400 font-serif italic text-xs">
                Aucune arrivée en attente. Tous les clients sont installés !
              </div>
            ) : (
              arrivals.map((r) => {
                const guest = clients.find(cl => cl.id === r.clientId);
                const room = chambres.find(ch => ch.id === r.chambreId);
                return (
                  <div 
                    key={r.id}
                    className="p-4 bg-slate-50 border border-slate-200 hover:border-slate-350 rounded-xl flex items-center justify-between transition-all"
                  >
                    <div className="space-y-1">
                      <span className="font-serif font-bold text-slate-850 block">{guest?.nom ?? 'Client Inconnu'}</span>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 font-semibold uppercase">
                        <span>Chambre {room?.numero ?? 'N/A'}</span>
                        <span>•</span>
                        <span>{r.checkIn} ➔ {r.checkOut}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onUpdateStatus(r.id, ReservationStatus.CHECKED_IN)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      Check-In
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Departures Block */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-serif font-semibold text-slate-800 text-base flex items-center gap-2">
              <LogOut className="w-5 h-5 text-indigo-500" />
              Départs prévus aujourd'hui ({departures.length})
            </h3>
            <span className="bg-indigo-50 text-indigo-600 border border-indigo-200 text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full uppercase">
              Check-Out Desk
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[500px]">
            {departures.length === 0 ? (
              <div className="text-center py-12 text-slate-400 font-serif italic text-xs">
                Aucun départ en attente de validation.
              </div>
            ) : (
              departures.map((r) => {
                const guest = clients.find(cl => cl.id === r.clientId);
                const room = chambres.find(ch => ch.id === r.chambreId);
                return (
                  <div 
                    key={r.id}
                    className="p-4 bg-slate-50 border border-slate-200 hover:border-slate-350 rounded-xl flex items-center justify-between transition-all"
                  >
                    <div className="space-y-1">
                      <span className="font-serif font-bold text-slate-850 block">{guest?.nom ?? 'Client Inconnu'}</span>
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 font-semibold uppercase">
                        <span>Chambre {room?.numero ?? 'N/A'}</span>
                        <span>•</span>
                        <span>{r.checkIn} ➔ {r.checkOut}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onUpdateStatus(r.id, ReservationStatus.CHECKED_OUT)}
                      className="bg-[#0F172A] hover:bg-slate-800 text-[#D4AF37] px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Check-Out
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
