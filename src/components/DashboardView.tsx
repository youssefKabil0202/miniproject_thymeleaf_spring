import React from 'react';
import { 
  Building, 
  CheckCircle, 
  Percent, 
  Coins, 
  Calendar, 
  Plus, 
  ChevronRight, 
  Users, 
  TrendingUp, 
  FileCode,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';
import { Chambre, Client, Reservation, RoomType } from '../types';

interface DashboardViewProps {
  chambres: Chambre[];
  reservations: Reservation[];
  clients: Client[];
  occupStartDate: string;
  setOccupStartDate: (v: string) => void;
  occupEndDate: string;
  setOccupEndDate: (v: string) => void;
  stats: {
    totalRooms: number;
    availableRooms: number;
    occupancyRate: number;
    totalRevenue: number;
    revPar: number;
    revByRoomType: Record<RoomType, number>;
  };
  setActiveTab: (tab: string) => void;
  setIsBookingModalOpen: (v: boolean) => void;
  setCurrentBooking: (v: any) => void;
  setIsChambreModalOpen: (v: boolean) => void;
  setCurrentChambre: (v: any) => void;
  setIsClientModalOpen: (v: boolean) => void;
  setCurrentClient: (v: any) => void;
}

export default function DashboardView({
  chambres,
  reservations,
  clients,
  occupStartDate,
  setOccupStartDate,
  occupEndDate,
  setOccupEndDate,
  stats,
  setActiveTab,
  setIsBookingModalOpen,
  setCurrentBooking,
  setIsChambreModalOpen,
  setCurrentChambre,
  setIsClientModalOpen,
  setCurrentClient
}: DashboardViewProps) {
  
  // Calculate dynamic statistics
  const percentageSingle = stats.totalRevenue > 0 ? (stats.revByRoomType.SINGLE / stats.totalRevenue) * 100 : 0;
  const percentageDouble = stats.totalRevenue > 0 ? (stats.revByRoomType.DOUBLE / stats.totalRevenue) * 100 : 0;
  const percentageSuite = stats.totalRevenue > 0 ? (stats.revByRoomType.SUITE / stats.totalRevenue) * 100 : 0;

  // Let's create some beautiful demo occupancy trend charts with styled divs
  const monthlyTrends = [
    { label: 'Jan', rate: 64 },
    { label: 'Fév', rate: 71 },
    { label: 'Mar', rate: 79 },
    { label: 'Avr', rate: 85 },
    { label: 'Mai', rate: 89 },
    { label: 'Jun', rate: 94 }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Title Panel */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight flex items-center gap-2">
            Tableau de Bord Commercial
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Rapports de gestion en temps réel, taux d'occupation et audit financier.
          </p>
        </div>

        {/* Dynamic Period Occupancy Controller */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center gap-3 justify-end">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
            Auditer la Période :
          </span>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={occupStartDate}
              onChange={(e) => setOccupStartDate(e.target.value)}
              className="bg-white border border-slate-200 text-xs rounded-lg px-2.5 py-1.5 text-slate-800 font-semibold focus:outline-hidden focus:border-[#D4AF37] font-mono shadow-inner"
            />
            <span className="text-slate-400 text-xs">au</span>
            <input
              type="date"
              value={occupEndDate}
              onChange={(e) => setOccupEndDate(e.target.value)}
              className="bg-white border border-slate-200 text-xs rounded-lg px-2.5 py-1.5 text-slate-800 font-semibold focus:outline-hidden focus:border-[#D4AF37] font-mono shadow-inner"
            />
          </div>
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider flex items-center gap-1">
            • Temps Réel
          </span>
        </div>
      </div>

      {/* KPI Stats widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Total Chambres</span>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-[#0F172A]">
              <Building className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-semibold text-slate-800">{stats.totalRooms}</span>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-[10px] text-slate-400 font-semibold font-mono">Unités sous supervision</span>
            </div>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Disponibilité Immédiate</span>
            <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100 text-emerald-600">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-semibold text-emerald-600">{stats.availableRooms}</span>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-[10px] text-emerald-600 font-bold font-mono">CHAMBRES LIBRES</span>
            </div>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Taux d'Occupation</span>
            <div className="bg-blue-50 p-2.5 rounded-xl border border-blue-100 text-blue-600">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-semibold text-slate-800">{stats.occupancyRate}%</span>
            <p className="text-[10px] text-slate-400 font-semibold font-mono mt-1.5">Moyenne sur la période</p>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase font-mono">Indice RevPAR</span>
            <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-100 text-[#D4AF37]">
              <Coins className="w-4 h-4 text-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-serif font-semibold text-slate-800">{stats.revPar} €</span>
            <p className="text-[10px] text-[#D4AF37] font-bold font-mono mt-1.5">Revenue / dispo</p>
          </div>
        </div>
      </div>

      {/* Primary Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales by Room Type */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 lg:col-span-7 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
            <h3 className="font-serif font-semibold text-slate-800 text-base flex items-center gap-2">
              <Coins className="w-5 h-5 text-[#D4AF37]" />
              Revenus par Catégorie de Logement
            </h3>
            <span className="bg-slate-50 border border-slate-200 text-slate-700 text-xs px-3 py-1 rounded-full font-bold font-mono">
              Brut cumulé: {stats.totalRevenue} €
            </span>
          </div>

          <div className="space-y-6">
            {/* SINGLE */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-2 text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#0F172A]" />
                  SINGLE (Grand Lit Simple)
                </span>
                <span className="font-mono text-slate-800 font-bold">{stats.revByRoomType.SINGLE} €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-[#0F172A] h-full rounded-full transition-all duration-700 shadow-xs" 
                  style={{ width: `${percentageSingle}%` }}
                />
              </div>
            </div>

            {/* DOUBLE */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-2 text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-600" />
                  DOUBLE (Chambre Twin / Lit King)
                </span>
                <span className="font-mono text-slate-800 font-bold">{stats.revByRoomType.DOUBLE} €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-blue-600 h-full rounded-full transition-all duration-700 shadow-xs" 
                  style={{ width: `${percentageDouble}%` }}
                />
              </div>
            </div>

            {/* SUITE */}
            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-2 text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#D4AF37]" />
                  SUITE (Suite Présidentielle Palace)
                </span>
                <span className="font-mono text-slate-800 font-bold">{stats.revByRoomType.SUITE} €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-[#D4AF37] h-full rounded-full transition-all duration-700 shadow-xs" 
                  style={{ width: `${percentageSuite}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-[10px] text-slate-400 font-medium uppercase font-mono tracking-wider">
              * Facturation des contrats confirmés ou en cours
            </span>
            <button 
              onClick={() => setActiveTab('payments')}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 transition-all"
            >
              Voir grand livre comptable
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Visual quick launch bento card */}
        <div className="bg-slate-900 navy-gradient text-white p-6 rounded-2xl lg:col-span-5 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-[#D4AF37] tracking-[0.2em] font-mono block uppercase">
              Raccourcis Pratiques Desk
            </span>
            <h3 className="font-serif font-medium text-lg text-slate-100 mt-1">
              Raccourcis Opérationnels
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => {
                  const todayStr = new Date().toISOString().split('T')[0];
                  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
                  setCurrentBooking({ 
                    checkIn: todayStr, 
                    checkOut: tomorrowStr, 
                    clientId: clients[0]?.id ?? '', 
                    statut: 'CONFIRMED' 
                  }); 
                  setIsBookingModalOpen(true);
                }}
                className="p-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left group"
              >
                <Plus className="w-5 h-5 text-[#D4AF37] mb-1.5" />
                <span className="block text-xs font-semibold text-slate-200">Réserver</span>
                <span className="text-[9px] text-slate-400 font-mono">CRÉER CONTRAT</span>
              </button>

              <button 
                onClick={() => {
                  setCurrentChambre({ numero: '', type: RoomType.SINGLE, prixNuit: 90, disponible: true });
                  setIsChambreModalOpen(true);
                }}
                className="p-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left group"
              >
                <Plus className="w-5 h-5 text-[#D4AF37] mb-1.5" />
                <span className="block text-xs font-semibold text-slate-200">Chambre</span>
                <span className="text-[9px] text-slate-400 font-mono">AJOUTER HÉBERGEMENT</span>
              </button>

              <button 
                onClick={() => {
                  setCurrentClient({ nom: '', passeport: '' });
                  setIsClientModalOpen(true);
                }}
                className="p-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left group"
              >
                <Plus className="w-5 h-5 text-[#D4AF37] mb-1.5" />
                <span className="block text-xs font-semibold text-slate-200">Inscrire Voyageur</span>
                <span className="text-[9px] text-slate-400 font-mono">ENREGISTRER FICHE</span>
              </button>

              <button 
                onClick={() => setActiveTab('springboot-code')}
                className="p-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 rounded-xl transition-all text-left group"
              >
                <FileCode className="w-5 h-5 text-[#D4AF37] mb-1.5" />
                <span className="block text-xs font-semibold text-slate-200">Code Java Spring</span>
                <span className="text-[9px] text-slate-400 font-mono">API CONTROLLERS</span>
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/15 p-4 rounded-xl mt-6">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] block">Modélisation Relationnelle Hibernate</span>
            <p className="text-xs text-slate-300 font-serif italic mt-1.5 leading-relaxed">
              Le simulateur de code JPA et Hibernate reproduit les types complexes des annotations de base de données relationnelle Spring MVC.
            </p>
          </div>
        </div>
      </div>

      {/* Extra: Beautiful Occupancy Monthly Projection Trend Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <h4 className="font-serif font-semibold text-slate-800 text-sm mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
          Projection Mensuelle du Taux d'Occupation
        </h4>

        <div className="grid grid-cols-6 gap-3 items-end h-28 pt-4">
          {monthlyTrends.map((trend) => (
            <div key={trend.label} className="flex flex-col items-center gap-2 group h-full justify-end">
              <div className="relative w-full text-center">
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-slate-850 text-white text-[9px] font-bold font-mono py-0.5 px-1.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {trend.rate}%
                </span>
                <div 
                  className="w-full bg-slate-50 border border-slate-200 hover:bg-slate-900 hover:border-transparent group-hover:navy-gradient h-16 rounded-lg transition-all flex items-end justify-center pb-1.5 overflow-hidden cursor-pointer"
                  style={{ height: `${trend.rate}%` }}
                >
                  <span className="text-[10px] font-mono font-bold text-slate-600 group-hover:text-[#D4AF37]">
                    {trend.rate}%
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase text-slate-400 font-mono tracking-wider">
                {trend.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
