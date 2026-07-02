import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, SlidersHorizontal, Grid, List, Check, X, ShieldCheck, HelpCircle } from 'lucide-react';
import { Chambre, RoomType } from '../types';

interface ChambresViewProps {
  chambres: Chambre[];
  onSaveChambre: (cham: Partial<Chambre>) => void;
  onDeleteChambre: (id: string, num: string) => void;
  onToggleChambreAvailability: (id: string) => void;
}

export default function ChambresView({
  chambres,
  onSaveChambre,
  onDeleteChambre,
  onToggleChambreAvailability
}: ChambresViewProps) {
  // Filters
  const [typeFilter, setTypeFilter] = useState<'ALL' | RoomType>('ALL');
  const [availabilityFilter, setAvailabilityFilter] = useState<'ALL' | 'AVAILABLE' | 'UNAVAILABLE'>('ALL');
  const [priceSort, setPriceSort] = useState<'DEFAULT' | 'LOW_TO_HIGH' | 'HIGH_TO_LOW'>('DEFAULT');
  const [viewMode, setViewMode] = useState<'GRID' | 'TABLE'>('GRID');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalRoom, setModalRoom] = useState<Partial<Chambre> | null>(null);

  const filteredChambres = useMemo(() => {
    let result = chambres.filter(c => {
      const matchesType = typeFilter === 'ALL' || c.type === typeFilter;
      const matchesAvail = availabilityFilter === 'ALL' || 
        (availabilityFilter === 'AVAILABLE' && c.disponible) ||
        (availabilityFilter === 'UNAVAILABLE' && !c.disponible);
      return matchesType && matchesAvail;
    });

    if (priceSort === 'LOW_TO_HIGH') {
      result = [...result].sort((a, b) => a.prixNuit - b.prixNuit);
    } else if (priceSort === 'HIGH_TO_LOW') {
      result = [...result].sort((a, b) => b.prixNuit - a.prixNuit);
    }
    return result;
  }, [chambres, typeFilter, availabilityFilter, priceSort]);

  const openAddModal = () => {
    setModalRoom({ numero: '', type: RoomType.SINGLE, prixNuit: 90, disponible: true });
    setIsModalOpen(true);
  };

  const openEditModal = (room: Chambre) => {
    setModalRoom({ ...room });
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalRoom?.numero || !modalRoom?.type || modalRoom.prixNuit === undefined) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    onSaveChambre(modalRoom);
    setIsModalOpen(false);
    setModalRoom(null);
  };

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
            Gestion du Parc de Chambres
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Typologie des hébergements, tarification des suites d'exception et disponibilité.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-slate-900 hover:bg-slate-800 text-[#D4AF37] px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs self-start"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Créer un Hébergement
        </button>
      </div>

      {/* Control filters bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Type filter */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Lit :</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold py-1.5 px-3 rounded-lg focus:outline-hidden focus:border-slate-400 transition-all font-sans"
            >
              <option value="ALL">Tous les lits</option>
              <option value={RoomType.SINGLE}>SINGLE</option>
              <option value={RoomType.DOUBLE}>DOUBLE</option>
              <option value={RoomType.SUITE}>SUITE</option>
            </select>
          </div>

          {/* Operational status filter */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Dispo :</span>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value as any)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold py-1.5 px-3 rounded-lg focus:outline-hidden focus:border-slate-400 transition-all font-sans"
            >
              <option value="ALL">Tous les statuts</option>
              <option value="AVAILABLE">Disponible</option>
              <option value="UNAVAILABLE">Bloquée/Indisponible</option>
            </select>
          </div>

          {/* Price Sorting filter */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Tri tarif :</span>
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as any)}
              className="bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold py-1.5 px-3 rounded-lg focus:outline-hidden focus:border-slate-400 transition-all font-sans"
            >
              <option value="DEFAULT">Défaut</option>
              <option value="LOW_TO_HIGH">Prix croissant</option>
              <option value="HIGH_TO_LOW">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Presentation modes */}
        <div className="flex items-center space-x-1 border border-slate-200 p-1 bg-slate-50 rounded-lg">
          <button
            onClick={() => setViewMode('GRID')}
            className={`p-1.5 rounded-md text-slate-600 hover:bg-white active:bg-white transition-all ${viewMode === 'GRID' ? 'bg-white shadow-xs text-slate-900 border border-slate-200/50' : 'hover:text-slate-900'}`}
          >
            <Grid className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setViewMode('TABLE')}
            className={`p-1.5 rounded-md text-slate-600 hover:bg-white active:bg-white transition-all ${viewMode === 'TABLE' ? 'bg-white shadow-xs text-slate-900 border border-slate-200/50' : 'hover:text-slate-900'}`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Grid presentation */}
      {viewMode === 'GRID' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredChambres.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-slate-200/80 text-slate-400 text-xs font-mono">
              Aucun résultat pour cette configuration.
            </div>
          ) : (
            filteredChambres.map((room) => (
              <div 
                key={room.id}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col justify-between"
              >
                {/* Header card with room number background banner */}
                <div className="bg-slate-50 p-5 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-slate-100">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Numéro</span>
                    <h3 className="font-serif font-black text-rose-950 text-xl tracking-tight leading-none mt-1">Chambre {room.numero}</h3>
                  </div>
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono ${
                    room.type === RoomType.SUITE 
                      ? 'bg-amber-50 text-[#D4AF37] border border-amber-200' 
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {room.type}
                  </span>
                </div>

                {/* Pricing & Operations info */}
                <div className="p-5 space-y-4">
                  <div className="flex justify-between items-end border-b border-slate-100 pb-3">
                    <span className="text-xs text-slate-400">Tarif par nuitée</span>
                    <span className="font-mono text-lg font-black text-slate-800">{room.prixNuit} €</span>
                  </div>

                  {/* Availability click toggle */}
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs text-slate-400">Statut de la gouvernance</span>
                    <button
                      onClick={() => onToggleChambreAvailability(room.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        room.disponible 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-200/80 hover:bg-emerald-100' 
                          : 'bg-rose-50 text-rose-500 border border-rose-200/80 hover:bg-rose-100'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${room.disponible ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      {room.disponible ? 'Disponible' : 'Bloquée'}
                    </button>
                  </div>
                </div>

                {/* Action panel footer */}
                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex justify-end space-x-2">
                  <button
                    onClick={() => openEditModal(room)}
                    className="text-slate-500 hover:text-slate-900 hover:bg-slate-200 p-2 rounded-lg transition-all"
                    title="Modifier les caractéristiques"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteChambre(room.id, room.numero)}
                    className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-all"
                    title="Supprimer la chambre"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Table presentation */
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                  <th className="px-6 py-4">Numéro</th>
                  <th className="px-6 py-4">Typologie de lit</th>
                  <th className="px-6 py-4">Tarif de séjour / Nuit</th>
                  <th className="px-6 py-4 text-center">Disponibilité</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredChambres.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 font-mono">
                      Aucun hébergement trouvé.
                    </td>
                  </tr>
                ) : (
                  filteredChambres.map((room) => (
                    <tr key={room.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-serif font-black text-slate-800 text-sm">Chambre {room.numero}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                          room.type === RoomType.SUITE 
                            ? 'bg-amber-50 text-[#D4AF37] border border-amber-200' 
                            : 'bg-slate-100 text-slate-600 border'
                        }`}>
                          {room.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-slate-800">{room.prixNuit} €</td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => onToggleChambreAvailability(room.id)}
                          className="mx-auto"
                        >
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                            room.disponible 
                              ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                              : 'bg-rose-50 text-rose-500 border border-rose-200'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${room.disponible ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                            {room.disponible ? 'Disponible' : 'Bloquée'}
                          </span>
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => openEditModal(room)}
                          className="text-slate-400 hover:text-slate-900 p-1.5 hover:bg-slate-100 rounded-lg transition-all"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteChambre(room.id, room.numero)}
                          className="text-slate-400 hover:text-rose-500 p-1.5 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Embedded room dialog modal */}
      {isModalOpen && modalRoom && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden transform transition-all">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-serif font-black text-slate-800 text-lg">
                {modalRoom.id ? 'Caractéristiques du logement' : 'Saisir un nouvel hébergement'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              {/* Room Number field */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Numéro unique
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: 204"
                  value={modalRoom.numero || ''}
                  onChange={(e) => setModalRoom({ ...modalRoom, numero: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400"
                />
              </div>

              {/* Room Type select */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Catégorie de lit
                </label>
                <select
                  value={modalRoom.type || RoomType.SINGLE}
                  onChange={(e) => setModalRoom({ ...modalRoom, type: e.target.value as RoomType })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden"
                >
                  <option value={RoomType.SINGLE}>SINGLE (Lit simple)</option>
                  <option value={RoomType.DOUBLE}>DOUBLE (Grand lit double)</option>
                  <option value={RoomType.SUITE}>SUITE (Appartement palace)</option>
                </select>
              </div>

              {/* Price field */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Tarif nuitée (€)
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  placeholder="Ex: 140"
                  value={modalRoom.prixNuit || ''}
                  onChange={(e) => setModalRoom({ ...modalRoom, prixNuit: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400 font-mono"
                />
              </div>

              {/* Availability field */}
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">Gouvernance opérationnelle</span>
                  <span className="text-[10px] text-slate-400 block font-serif italic">Rendre disponible immédiatement aux réservations</span>
                </div>
                <input
                  type="checkbox"
                  checked={modalRoom.disponible ?? true}
                  onChange={(e) => setModalRoom({ ...modalRoom, disponible: e.target.checked })}
                  className="w-4 h-4 text-[#D4AF37] focus:ring-[#D4AF37] border-slate-300 rounded-sm"
                />
              </div>

              {/* Form buttons */}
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
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
