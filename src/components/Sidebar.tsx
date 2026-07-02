import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  UserSquare2,
  Bed,
  CheckSquare,
  DoorOpen,
  CreditCard,
  Receipt,
  Users2,
  LineChart,
  BarChart4,
  Settings2,
  FileCode,
  Menu,
  X,
  Hotel
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', name: 'Tableau de Bord', icon: LayoutDashboard, category: 'OPÉRATIONS' },
    { id: 'reservations', name: 'Réservations', icon: CalendarDays, category: 'OPÉRATIONS' },
    { id: 'clients', name: 'Registre Clients', icon: UserSquare2, category: 'OPÉRATIONS' },
    { id: 'chambres', name: 'Chambres', icon: Bed, category: 'OPÉRATIONS' },
    { id: 'checkin-checkout', name: 'Arrivées / Départs', icon: DoorOpen, category: 'SERVICES' },
    { id: 'housekeeping', name: 'Gouvernance (Housekeeping)', icon: CheckSquare, category: 'SERVICES' },
    { id: 'payments', name: 'Paiements', icon: CreditCard, category: 'FINANCES' },
    { id: 'invoices', name: 'Factures (Folio)', icon: Receipt, category: 'FINANCES' },
    { id: 'staff', name: 'Roster Equipe', icon: Users2, category: 'ADMINISTRATION' },
    { id: 'analytics', name: 'Statistiques & Taux', icon: LineChart, category: 'ADMINISTRATION' },
    { id: 'reports', name: 'Rapports Financiers', icon: BarChart4, category: 'ADMINISTRATION' },
    { id: 'springboot-code', name: 'Architecture Spring', icon: FileCode, category: 'INGÉNIERIE' },
    { id: 'settings', name: 'Configuration', icon: Settings2, category: 'ADMINISTRATION' },
  ];

  // Group by category helper
  const categories = ['OPÉRATIONS', 'SERVICES', 'FINANCES', 'ADMINISTRATION', 'INGÉNIERIE'];

  return (
    <>
      {/* Mobile top-bar header */}
      <div className="md:hidden flex items-center justify-between bg-[#0F172A] text-white p-4 sticky top-0 z-50 border-b border-[#1E293B] shadow-md">
        <div className="flex items-center space-x-2.5">
          <div className="bg-[#D4AF37]/10 p-1.5 rounded-sm border border-[#D4AF37]/35 text-[#D4AF37]">
            <Hotel className="w-5 h-5 stroke-[1.5]" />
          </div>
          <div>
            <span className="font-serif font-semibold text-lg tracking-wider text-slate-100 uppercase">
              Grand Mirage
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="text-slate-300 hover:text-[#D4AF37] focus:outline-hidden p-1.5 rounded-md hover:bg-[#1E293B]"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar background container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0F172A] border-r border-[#1E293B] flex flex-col justify-between transition-transform duration-300 transform md:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } h-full`}
      >
        <div>
          {/* Brand Panel */}
          <div className="px-6 py-6 border-b border-[#1E293B] flex items-center space-x-3 bg-[#090D1A]">
            <div className="bg-[#D4AF37]/10 text-[#D4AF37] p-2.5 rounded-sm border border-[#D4AF37]/25">
              <Hotel className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <span className="font-serif font-medium text-lg tracking-widest text-[#D4AF37] uppercase block leading-none">
                Mirage Palace
              </span>
              <p className="text-[9px] uppercase font-mono text-slate-400 tracking-[0.25em] leading-none mt-1.5">
                Luxury Operations
              </p>
            </div>
          </div>

          {/* Navigation Items (with beautiful categorization) */}
          <div className="px-3 py-4 space-y-5 overflow-y-auto max-h-[calc(100vh-140px)]">
            {categories.map((cat) => {
              const items = menuItems.filter((i) => i.category === cat);
              return (
                <div key={cat} className="space-y-1">
                  <h4 className="px-3 text-[10px] uppercase font-mono tracking-[0.2em] text-[#D4AF37]/75 font-semibold">
                    {cat}
                  </h4>
                  <div className="space-y-0.5">
                    {items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            setIsMobileOpen(false);
                          }}
                          className={`w-full group px-3 py-2 flex items-center space-x-3 rounded-lg text-xs font-medium tracking-wide transition-all ${
                            isActive
                              ? 'bg-[#1E293B] text-[#D4AF37] border-l-2 border-[#D4AF37] shadow-inner font-semibold'
                              : 'text-slate-300 hover:text-white hover:bg-[#1E293B]/40'
                          }`}
                        >
                          <Icon
                            className={`w-4 text-slate-100 h-4 ease-in-out duration-150 ${
                              isActive ? 'text-[#D4AF37]' : 'text-slate-400 group-hover:text-white'
                            }`}
                          />
                          <span>{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* User Card */}
        <div className="p-4 bg-[#090D1A] border-t border-[#1E293B] flex items-center space-x-3">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Hôte de réception"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full border border-[#D4AF37]/50 object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#090D1A]" />
          </div>
          <div className="min-w-0">
            <span className="block text-xs font-semibold text-slate-100 truncate">Admin</span>
            <span className="block text-[10px] text-slate-400 font-mono truncate">CONCIERGE EN CHEF</span>
          </div>
        </div>
      </aside>

      {/* Background Overlay for mobile menu */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden"
        />
      )}
    </>
  );
}
