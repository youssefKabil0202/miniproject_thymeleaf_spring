import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, Award, Mail, Phone, MapPin, UserCheck, X } from 'lucide-react';
import { Client, Reservation } from '../types';

interface ClientsViewProps {
  clients: Client[];
  reservations: Reservation[];
  onSaveClient: (client: Partial<Client>) => void;
  onDeleteClient: (id: string, name: string) => void;
}

export default function ClientsView({
  clients,
  reservations,
  onSaveClient,
  onDeleteClient
}: ClientsViewProps) {
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalClient, setModalClient] = useState<Partial<Client> | null>(null);

  const filteredClients = useMemo(() => {
    if (!search.trim()) return clients;
    const lower = search.toLowerCase();
    return clients.filter(c => 
      c.nom.toLowerCase().includes(lower) || 
      c.passeport.toLowerCase().includes(lower)
    );
  }, [clients, search]);

  const openAddModal = () => {
    setModalClient({ nom: '', passeport: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (cl: Client) => {
    setModalClient({ ...cl });
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalClient?.nom || !modalClient?.passeport) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    onSaveClient(modalClient);
    setIsModalOpen(false);
    setModalClient(null);
  };

  // Helper to determine luxurious VIP status based on bookings history length
  const getClientLoyalty = (clientId: string) => {
    const bookingCount = reservations.filter(r => r.clientId === clientId).length;
    if (bookingCount >= 3) return { label: 'Elite VIP', color: 'bg-amber-100 text-amber-800 border-amber-200' };
    if (bookingCount > 0) return { label: 'Privilège Gold', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
    return { label: 'Nouveau Voyageur', color: 'bg-slate-50 text-slate-500 border-slate-200' };
  };

  // Static mockup avatars for our register
  const getInitials = (name: string) => {
    const split = name.split(' ');
    if (split.length >= 2) return (split[0][0] + split[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
            Fichier d'Identité Clients (CRM)
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Enregistrement des détails d'identité, historique des séjours et classifications de fidélité.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-slate-900 hover:bg-slate-800 text-[#D4AF37] px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs self-start"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Inscrire un Client
        </button>
      </div>

      {/* Database Search Filter */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Rechercher par nom de famille ou numéro de passeport..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 pl-9 pr-4 py-2 text-slate-800 rounded-lg text-xs focus:outline-hidden focus:border-slate-400 transition-all placeholder-slate-400"
          />
        </div>

        <div className="text-xs text-slate-400 font-bold font-mono uppercase">
          {filteredClients.length} Dossiers Enregistrés
        </div>
      </div>

      {/* CRM Contact Grid cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredClients.length === 0 ? (
          <div className="col-span-full py-12 text-center bg-white rounded-xl border border-slate-200 text-slate-400 font-mono text-xs">
            Aucun dossier ne correspond.
          </div>
        ) : (
          filteredClients.map((cl) => {
            const stayCount = reservations.filter(r => r.clientId === cl.id).length;
            const loyalty = getClientLoyalty(cl.id);
            return (
              <div 
                key={cl.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col md:flex-row md:items-start gap-4 justify-between"
              >
                {/* Left Profile Info */}
                <div className="flex items-start space-x-4">
                  {/* Avatar box */}
                  <div className="w-12 h-12 rounded-full navy-gradient text-[#D4AF37] font-semibold text-sm flex items-center justify-center border border-[#D4AF37]/30 flex-none uppercase">
                    {getInitials(cl.nom)}
                  </div>

                  <div className="space-y-1.5">
                    <div>
                      <h3 className="font-serif font-semibold text-slate-800 text-base leading-tight">
                        {cl.nom}
                      </h3>
                      {/* Loyalty Badge */}
                      <span className={`inline-flex items-center px-2 py-0.5 mt-1 border rounded-full text-[10px] font-bold font-mono uppercase ${loyalty.color}`}>
                        {loyalty.label}
                      </span>
                    </div>

                    {/* Passport details */}
                    <div className="text-xs text-slate-500 font-mono space-y-1">
                      <p className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Passeport: <span className="font-bold text-slate-700">{cl.passeport}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                        ID dossier: <span className="text-slate-400 truncate max-w-[120px]">{cl.id.replace('cl-', '')}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right stay count and action panel */}
                <div className="flex flex-row md:flex-col justify-between items-end gap-3 border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
                  <div className="text-left md:text-right">
                    <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase">CONTRATS</span>
                    <span className="font-serif font-black text-slate-800 text-lg">{stayCount} séjours</span>
                  </div>

                  <div className="flex space-x-1">
                    <button
                      onClick={() => openEditModal(cl)}
                      className="text-slate-400 hover:text-slate-900 hover:bg-slate-100 p-2 rounded-lg transition-all"
                      title="Éditer la fiche client"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteClient(cl.id, cl.nom)}
                      className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-all"
                      title="Bannir ou supprimer ce dossier"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Embedded Client Modal */}
      {isModalOpen && modalClient && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden transform transition-all">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h2 className="font-serif font-black text-slate-800 text-lg">
                {modalClient.id ? 'Modifier la fiche client' : "Création d'un dossier client"}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Nom Complet du Voyageur
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sébastien Roche "
                  value={modalClient.nom || ''}
                  onChange={(e) => setModalClient({ ...modalClient, nom: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400"
                />
              </div>

              {/* Passport */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono mb-2">
                  Numéro de Passeport / ID National
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: FR89025178B"
                  value={modalClient.passeport || ''}
                  onChange={(e) => setModalClient({ ...modalClient, passeport: e.target.value.toUpperCase() })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs focus:outline-hidden focus:border-slate-400 font-mono"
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
                  Valider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
