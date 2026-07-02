import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, ArrowRight, Search, X, Calendar, AlertTriangle, ShieldCheck, Check } from 'lucide-react';
import { Chambre, Client, Reservation, ReservationStatus } from '../types';

interface ReservationsViewProps {
  reservations: Reservation[];
  chambres: Chambre[];
  clients: Client[];
  onSaveReservation: (res: Partial<Reservation>) => void;
  onQuickCancelReservation: (id: string) => void;
  onDeleteReservation: (id: string) => void;
}

export default function ReservationsView({
  reservations,
  chambres,
  clients,
  onSaveReservation,
  onQuickCancelReservation,
  onDeleteReservation
}: ReservationsViewProps) {
  // Filter variables
  const [statusFilter, setStatusFilter] = useState<'ALL' | ReservationStatus>('ALL');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalBooking, setModalBooking] = useState<Partial<Reservation> | null>(null);

  const filteredReservations = useMemo(() => {
    return reservations.filter(r => {
      const matchesStatus = statusFilter === 'ALL' || r.statut === statusFilter;
      const matchesStart = !dateStart || r.checkIn >= dateStart;
      const matchesEnd = !dateEnd || r.checkOut <= dateEnd;
      return matchesStatus && matchesStart && matchesEnd;
    });
  }, [reservations, statusFilter, dateStart, dateEnd]);

  // Dynamically calculate preview of pricing
  const livePreview = useMemo(() => {
    if (!modalBooking?.chambreId || !modalBooking?.checkIn || !modalBooking?.checkOut) return null;
    if (modalBooking.checkIn >= modalBooking.checkOut) return { nights: 0, total: 0, roomPrice: 0 };
    const room = chambres.find(c => c.id === modalBooking.chambreId);
    if (!room) return null;

    const startDate = new Date(modalBooking.checkIn);
    const endDate = new Date(modalBooking.checkOut);
    const diffTime = endDate.getTime() - startDate.getTime();
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return {
      nights,
      roomPrice: room.prixNuit,
      total: nights * room.prixNuit
    };
  }, [modalBooking?.chambreId, modalBooking?.checkIn, modalBooking?.checkOut, chambres]);

  // Dynamically filter rooms available for checkIn / checkOut dates (prevent double booking)
  const availableRooms = useMemo(() => {
    if (!modalBooking?.checkIn || !modalBooking?.checkOut) return [];
    if (modalBooking.checkIn >= modalBooking.checkOut) return [];

    return chambres.filter(c => {
      // Must be set as available in general, unless already assigned to this booking (when editing)
      if (!c.disponible) {
        const isAssigned = modalBooking.id && 
          reservations.find(r => r.id === modalBooking.id)?.chambreId === c.id;
        if (!isAssigned) return false;
      }

      // Check collision overlaps
      const overlap = reservations.some(r => {
        if (r.statut === ReservationStatus.CANCELLED) return false;
        if (modalBooking.id && r.id === modalBooking.id) return false;
        if (r.chambreId !== c.id) return false;
        return r.checkIn < modalBooking.checkOut! && r.checkOut > modalBooking.checkIn!;
      });

      return !overlap;
    });
  }, [modalBooking?.checkIn, modalBooking?.checkOut, modalBooking?.id, chambres, reservations]);

  const openAddModal = () => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
    setModalBooking({
      checkIn: today,
      checkOut: tomorrow,
      clientId: clients[0]?.id ?? '',
      statut: ReservationStatus.CONFIRMED
    });
    setIsModalOpen(true);
  };

  const openEditModal = (r: Reservation) => {
    setModalBooking({ ...r });
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalBooking?.clientId || !modalBooking?.chambreId || !modalBooking?.checkIn || !modalBooking?.checkOut) {
      alert("Veuillez remplir tous les champs requit.");
      return;
    }
    if (modalBooking.checkIn >= modalBooking.checkOut) {
      alert("Date de départ incohérente.");
      return;
    }
    onSaveReservation(modalBooking);
    setIsModalOpen(false);
    setModalBooking(null);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
            Registre des Réservations & Séjours
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Création de contrats d'hébergement, planification de plannings et d'états d'occupation.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-slate-900 hover:bg-slate-800 text-[#D4AF37] px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs self-start"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Créer un Contrat de Séjour
        </button>
      </div>

      {/* Filters ledger block */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Status selector */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Statut :</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold py-1.5 px-3 rounded-lg focus:outline-hidden focus:border-slate-400 transition-all font-sans"
            >
              <option value="ALL">Tous les statuts</option>
              <option value={ReservationStatus.CONFIRMED}>CONFIRMED</option>
              <option value={ReservationStatus.CHECKED_IN}>CHECKED_IN</option>
              <option value={ReservationStatus.CHECKED_OUT}>CHECKED_OUT</option>
              <option value={ReservationStatus.CANCELLED}>CANCELLED</option>
            </select>
          </div>

          {/* Date boundaries */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Du :</span>
            <input
              type="date"
              value={dateStart}
              onChange={(e) => setDateStart(e.target.value)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs py-1 px-2 rounded-lg font-mono focus:outline-hidden"
            />
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">au :</span>
            <input
              type="date"
              value={dateEnd}
              onChange={(e) => setDateEnd(e.target.value)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs py-1 px-2 rounded-lg font-mono focus:outline-hidden"
            />
          </div>
        </div>

        <div className="text-xs text-slate-400 font-bold font-mono uppercase">
          {filteredReservations.length} Contrats listés
        </div>
      </div>

      {/* Advanced list table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                <th className="px-6 py-4">Client hébergé</th>
                <th className="px-6 py-4 text-center">N° Chambre</th>
                <th className="px-6 py-4">Dates d'occupation (In ➔ Out)</th>
                <th className="px-6 py-4 text-right">Facture totale</th>
                <th className="px-6 py-4 text-center">État du séjour</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredReservations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-mono">
                    Aucun contrat de séjour trouvé.
                  </td>
                </tr>
              ) : (
                filteredReservations.map((r) => {
                  const room = chambres.find(cb => cb.id === r.chambreId);
                  const guest = clients.find(cl => cl.id === r.clientId);
                  return (
                    <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-serif font-semibold block text-slate-850 text-sm">{guest?.nom ?? 'Client Inconnu'}</span>
                        <span className="text-slate-400 text-[10px] font-mono tracking-wider">{guest?.passeport ?? 'N/A'}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md">
                          Chambre {room?.numero ?? 'NULL'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-mono font-bold">
                          <span>{r.checkIn}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{r.checkOut}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-bold text-slate-900 text-sm">
                        {r.total} €
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono ${
                          r.statut === ReservationStatus.CHECKED_OUT ? 'bg-slate-100 text-slate-500 border border-slate-200' :
                          r.statut === ReservationStatus.CHECKED_IN ? 'bg-blue-50 text-blue-600 border border-blue-200/80' :
                          r.statut === ReservationStatus.CANCELLED ? 'bg-red-50 text-red-500 border border-red-200/50' :
                          'bg-emerald-50 text-emerald-600 border border-emerald-200/80'
                        }`}>
                          {r.statut}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                        {r.statut !== ReservationStatus.CANCELLED && r.statut !== ReservationStatus.CHECKED_OUT && (
                          <button
                            onClick={() => onQuickCancelReservation(r.id)}
                            className="text-red-500 border border-red-200 hover:bg-red-50 px-2.5 py-1.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer"
                          >
                            Annuler
                          </button>
                        )}
                        <button
                          onClick={() => openEditModal(r)}
                          className="text-slate-400 hover:text-slate-900 p-1.5 hover:bg-slate-100 rounded-lg transition-all"
                          title="Modifier le séjour"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteReservation(r.id)}
                          className="text-slate-400 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition-all"
                          title="Retirer définitivement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Form Modal */}
      {isModalOpen && modalBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden transform transition-all">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-serif font-black text-slate-800 text-lg">
                {modalBooking.id ? 'Caractéristiques du contrat' : 'Création d\'un contrat de séjour'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              {/* Client Selector */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Client Dépositaire (Créancier)
                </label>
                <select
                  value={modalBooking.clientId || ''}
                  onChange={(e) => setModalBooking({ ...modalBooking, clientId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden"
                >
                  <option value="" disabled>Sélectionner le dossier du client...</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.nom} ({c.passeport})</option>
                  ))}
                </select>
              </div>

              {/* Dates boundaries selection */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={modalBooking.checkIn || ''}
                    onChange={(e) => setModalBooking({ ...modalBooking, checkIn: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs font-mono focus:outline-hidden focus:border-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={modalBooking.checkOut || ''}
                    onChange={(e) => setModalBooking({ ...modalBooking, checkOut: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs font-mono focus:outline-hidden focus:border-slate-400"
                  />
                </div>
              </div>

              {/* Room assignment selection based on date boundaries */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Chambre disponible pour cette période
                </label>
                <select
                  value={modalBooking.chambreId || ''}
                  onChange={(e) => setModalBooking({ ...modalBooking, chambreId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden"
                >
                  <option value="">-- Assigner un hébergement dispo --</option>
                  {/* Highlight recently assigned room if editing */}
                  {modalBooking.id && (
                    chambres.filter(c => c.id === r_assigned_room_id(modalBooking.id!, reservations)).map(c => (
                      <option key={c.id} value={c.id}>
                        Chambre {c.numero} ({c.type} - {c.prixNuit}€/nuit) [Assignée Actuelle]
                      </option>
                    ))
                  )}
                  {availableRooms.map(c => (
                    <option key={c.id} value={c.id}>
                      Chambre {c.numero} ({c.type} - {c.prixNuit}€/nuit)
                    </option>
                  ))}
                </select>
                {modalBooking.checkIn && modalBooking.checkOut && modalBooking.checkIn < modalBooking.checkOut && availableRooms.length === 0 && !modalBooking.id && (
                  <p className="text-[10px] text-rose-500 font-serif italic mt-2 flex items-center gap-1 bg-rose-50/50 p-2 rounded-md">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> No available chambers found matching date criteria.
                  </p>
                )}
              </div>

              {/* Status Select */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Statut du dossier
                </label>
                <select
                  value={modalBooking.statut || ReservationStatus.CONFIRMED}
                  onChange={(e) => setModalBooking({ ...modalBooking, statut: e.target.value as ReservationStatus })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden"
                >
                  <option value={ReservationStatus.CONFIRMED}>CONFIRMED</option>
                  <option value={ReservationStatus.CHECKED_IN}>CHECKED_IN</option>
                  <option value={ReservationStatus.CHECKED_OUT}>CHECKED_OUT</option>
                  <option value={ReservationStatus.CANCELLED}>CANCELLED</option>
                </select>
              </div>

              {/* Live Preview section */}
              {livePreview && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center bg-gradient-to-r from-slate-50 to-slate-100">
                  <div className="space-y-0.5">
                    <span className="block text-[10px] font-bold text-slate-400 font-mono uppercase">Simulation Devis</span>
                    <p className="text-xs font-semibold text-slate-700">{livePreview.nights} nuits • {livePreview.roomPrice} € / nuitée</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-[9px] font-bold text-slate-400 font-mono">NET À PAYER</span>
                    <span className="text-lg font-mono font-black text-[#D4AF37]">{livePreview.total} €</span>
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-lg text-xs"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-[#D4AF37] font-semibold px-4 py-2 rounded-lg text-xs shadow-xs"
                >
                  Valider la Réservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper to find currently assigned room id
function r_assigned_room_id(bookingId: string, list: Reservation[]) {
  return list.find(r => r.id === bookingId)?.chambreId ?? '';
}
