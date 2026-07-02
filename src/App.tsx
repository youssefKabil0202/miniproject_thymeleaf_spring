import React, { useState, useMemo, useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { RoomType, ReservationStatus, Chambre, Client, Reservation } from './types';
import { INITIAL_CHAMBRES, INITIAL_CLIENTS, INITIAL_RESERVATIONS } from './data/starterData';

// Component imports
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import ChambresView from './components/ChambresView';
import ClientsView from './components/ClientsView';
import ReservationsView from './components/ReservationsView';
import HousekeepingView from './components/HousekeepingView';
import CheckinCheckoutView from './components/CheckinCheckoutView';
import PaymentsView from './components/PaymentsView';
import InvoicesView from './components/InvoicesView';
import StaffView from './components/StaffView';
import ReportsView from './components/ReportsView';
import SpringBootView from './components/SpringBootView';
import SettingsView from './components/SettingsView';

export default function App() {
  // --- Persistent State hooks ---
  const [chambres, setChambres] = useState<Chambre[]>(() => {
    const local = localStorage.getItem('hotel_chambres');
    return local ? JSON.parse(local) : INITIAL_CHAMBRES;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const local = localStorage.getItem('hotel_clients');
    return local ? JSON.parse(local) : INITIAL_CLIENTS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const local = localStorage.getItem('hotel_reservations');
    return local ? JSON.parse(local) : INITIAL_RESERVATIONS;
  });

  // Sync state to local storage on adjustments
  useEffect(() => {
    localStorage.setItem('hotel_chambres', JSON.stringify(chambres));
  }, [chambres]);

  useEffect(() => {
    localStorage.setItem('hotel_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('hotel_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // --- UI Navigation state ---
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Auto clear notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
  };

  // --- Dynamic Dashboard computations ---
  const [occupStartDate, setOccupStartDate] = useState<string>('2026-06-01');
  const [occupEndDate, setOccupEndDate] = useState<string>('2026-06-08');

  const stats = useMemo(() => {
    const totalRooms = chambres.length;
    const availableRooms = chambres.filter(c => c.disponible).length;

    // Occupied rooms in selected dynamic period
    const occupiedChambreIds = new Set<string>();
    reservations.forEach(r => {
      if (r.statut === ReservationStatus.CONFIRMED || r.statut === ReservationStatus.CHECKED_IN) {
        const overlaps = r.checkIn < occupEndDate && r.checkOut > occupStartDate;
        if (overlaps) {
          occupiedChambreIds.add(r.chambreId);
        }
      }
    });

    const occupiedCountForPeriod = Array.from(occupiedChambreIds).filter(cid => 
      chambres.some(c => c.id === cid)
    ).length;

    const occupancyRate = totalRooms > 0 
      ? Number(((occupiedCountForPeriod / totalRooms) * 100).toFixed(1)) 
      : 0;

    // Total active revenue (not cancelled)
    const totalRevenue = reservations
      .filter(r => r.statut !== ReservationStatus.CANCELLED)
      .reduce((sum, r) => sum + r.total, 0);

    // RevPAR = total revenue / total available rooms
    const revPar = availableRooms > 0 
      ? Number((totalRevenue / availableRooms).toFixed(2)) 
      : 0;

    // Revenue by Room Type calculations
    const revByRoomType = {
      [RoomType.SINGLE]: 0,
      [RoomType.DOUBLE]: 0,
      [RoomType.SUITE]: 0
    };

    reservations.forEach(r => {
      if (r.statut !== ReservationStatus.CANCELLED) {
        const room = chambres.find(c => c.id === r.chambreId);
        if (room) {
          revByRoomType[room.type] += r.total;
        }
      }
    });

    return {
      totalRooms,
      availableRooms,
      occupancyRate,
      totalRevenue,
      revPar,
      revByRoomType
    };
  }, [chambres, reservations, occupStartDate, occupEndDate]);

  // --- CRUD Handlers ---

  // Chambers
  const handleSaveChambre = (room: Partial<Chambre>) => {
    if (!room.numero || !room.type || room.prixNuit === undefined) {
      showNotification('error', "Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (room.prixNuit <= 0) {
      showNotification('error', "Le prix d'une nuitée doit être supérieur à zero.");
      return;
    }

    // Check unique room number
    const duplicate = chambres.find(c => c.numero === room.numero && c.id !== room.id);
    if (duplicate) {
      showNotification('error', `Le numéro de chambre ${room.numero} existe déjà !`);
      return;
    }

    if (room.id) {
      setChambres(prev => prev.map(c => c.id === room.id ? (room as Chambre) : c));
      showNotification('success', `La chambre ${room.numero} a été configurée.`);
    } else {
      const newChambre: Chambre = {
        id: 'ch-' + Date.now(),
        numero: room.numero,
        type: room.type as RoomType,
        prixNuit: room.prixNuit,
        disponible: room.disponible ?? true
      };
      setChambres(prev => [...prev, newChambre]);
      showNotification('success', `La chambre ${newChambre.numero} a été créée dans le catalogue.`);
    }
  };

  const handleDeleteChambre = (id: string, num: string) => {
    const hasBookings = reservations.some(r => r.chambreId === id);
    if (hasBookings) {
      showNotification('error', `Opération révoquée : Des réservations sont en cours pour la chambre ${num}.`);
      return;
    }
    setChambres(prev => prev.filter(c => c.id !== id));
    showNotification('success', `La chambre ${num} a été retirée.`);
  };

  const handleToggleChambreAvailability = (id: string) => {
    setChambres(prev => prev.map(c => {
      if (c.id === id) {
        const nextStatus = !c.disponible;
        showNotification('success', `Maintenance chambre ${c.numero} : ${nextStatus ? 'Libre' : 'Bloquée'}`);
        return { ...c, disponible: nextStatus };
      }
      return c;
    }));
  };

  // Guest saving
  const handleSaveClient = (clientClass: Partial<Client>) => {
    if (!clientClass.nom || !clientClass.passeport) {
      showNotification('error', "Veuillez spécifier un nom et un passeport.");
      return;
    }

    const duplicate = clients.find(c => c.passeport.toUpperCase() === clientClass.passeport?.toUpperCase() && c.id !== clientClass.id);
    if (duplicate) {
      showNotification('error', `Ce numéro de passeport (${clientClass.passeport}) est déjà utilisé.`);
      return;
    }

    if (clientClass.id) {
      setClients(prev => prev.map(c => c.id === clientClass.id ? (clientClass as Client) : c));
      showNotification('success', `Fiche de ${clientClass.nom} modifiée.`);
    } else {
      const newClient: Client = {
        id: 'cl-' + Date.now(),
        nom: clientClass.nom,
        passeport: clientClass.passeport.toUpperCase()
      };
      setClients(prev => [...prev, newClient]);
      showNotification('success', `Le dossier de ${newClient.nom} a été créé.`);
    }
  };

  const handleDeleteClient = (id: string, name: string) => {
    const hasBookings = reservations.some(r => r.clientId === id);
    if (hasBookings) {
      showNotification('error', `Le client ${name} ne peut pas être supprimé car ses séjours sont indexés.`);
      return;
    }
    setClients(prev => prev.filter(c => c.id !== id));
    showNotification('success', `Dossier de ${name} purgé.`);
  };

  // Reservations
  const handleSaveReservation = (res: Partial<Reservation>) => {
    if (!res.clientId || !res.chambreId || !res.checkIn || !res.checkOut) {
      showNotification('error', "Tous les champs de la réservation sont requis.");
      return;
    }

    if (res.checkIn >= res.checkOut) {
      showNotification('error', "Dates incohérentes.");
      return;
    }

    // Double check collisions
    const collision = reservations.some(r => {
      if (r.statut === ReservationStatus.CANCELLED) return false;
      if (res.id && r.id === res.id) return false;
      if (r.chambreId !== res.chambreId) return false;
      return r.checkIn < res.checkOut! && r.checkOut > res.checkIn!;
    });

    if (collision) {
      showNotification('error', "Chevauchement détecté sur ces dates !");
      return;
    }

    // Calc total nights cost
    const start = new Date(res.checkIn);
    const end = new Date(res.checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.ceil(diff / (1000 * 3600 * 24));
    const roomObject = chambres.find(c => c.id === res.chambreId);
    const totalCost = (nights > 0 && roomObject) ? nights * roomObject.prixNuit : 0;

    if (res.id) {
      setReservations(prev => prev.map(r => r.id === res.id ? { ...r, ...res, total: totalCost } as Reservation : r));
      showNotification('success', "Le contrat de séjour a été actualisé.");
    } else {
      const newRes: Reservation = {
        id: 'res-' + Date.now(),
        clientId: res.clientId,
        chambreId: res.chambreId,
        checkIn: res.checkIn,
        checkOut: res.checkOut,
        statut: res.statut ?? ReservationStatus.CONFIRMED,
        total: totalCost
      };
      setReservations(prev => [newRes, ...prev]);
      showNotification('success', "Nuitées réservées et comptabilisées avec succès.");
    }
  };

  const handleQuickCancelReservation = (id: string) => {
    setReservations(prev => prev.map(r => {
      if (r.id === id) {
        showNotification('success', `Réservation annulée.`);
        return { ...r, statut: ReservationStatus.CANCELLED };
      }
      return r;
    }));
  };

  const handleDeleteReservation = (id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
    showNotification('success', "Le dossier de séjour a été détruit définitivement.");
  };

  // Simple status checkin/checkout updater
  const handleUpdateReservationStatus = (id: string, nextStatus: ReservationStatus) => {
    setReservations(prev => prev.map(r => {
      if (r.id === id) {
        showNotification('success', `Dossier #${id.replace('res-', '')} actualisé : ${nextStatus}`);
        return { ...r, statut: nextStatus };
      }
      return r;
    }));
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-800 antialiased font-sans">
      
      {/* 1. Collapsible Sidebar Left */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Main Content Right Grid */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0">
        
        {/* Header toolbar */}
        <Header 
          notification={notification} 
          onClearNotification={() => setNotification(null)} 
        />

        {/* Global Toast Banner */}
        {notification && (
          <div className="mx-6 mt-4 p-4 rounded-xl flex items-center justify-between transition-all shadow-md animate-fade-in z-50 border border-slate-100 bg-white" id="global-toast">
            <div className="flex items-center space-x-2.5">
              {notification.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-500" />
              )}
              <span className="text-xs font-semibold text-slate-700">{notification.message}</span>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-slate-400 hover:text-slate-600 focus:outline-hidden"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Current panel viewport container */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardView 
              chambres={chambres}
              reservations={reservations}
              clients={clients}
              occupStartDate={occupStartDate}
              setOccupStartDate={setOccupStartDate}
              occupEndDate={occupEndDate}
              setOccupEndDate={setOccupEndDate}
              stats={stats}
              setActiveTab={setActiveTab}
              setIsBookingModalOpen={() => {}}
              setCurrentBooking={() => {}}
              setIsChambreModalOpen={() => {}}
              setCurrentChambre={() => {}}
              setIsClientModalOpen={() => {}}
              setCurrentClient={() => {}}
            />
          )}

          {activeTab === 'chambres' && (
            <ChambresView 
              chambres={chambres}
              onSaveChambre={handleSaveChambre}
              onDeleteChambre={handleDeleteChambre}
              onToggleChambreAvailability={handleToggleChambreAvailability}
            />
          )}

          {activeTab === 'clients' && (
            <ClientsView 
              clients={clients}
              reservations={reservations}
              onSaveClient={handleSaveClient}
              onDeleteClient={handleDeleteClient}
            />
          )}

          {activeTab === 'reservations' && (
            <ReservationsView 
              reservations={reservations}
              chambres={chambres}
              clients={clients}
              onSaveReservation={handleSaveReservation}
              onQuickCancelReservation={handleQuickCancelReservation}
              onDeleteReservation={handleDeleteReservation}
            />
          )}

          {activeTab === 'checkin-checkout' && (
            <CheckinCheckoutView 
              reservations={reservations}
              chambres={chambres}
              clients={clients}
              onUpdateStatus={handleUpdateReservationStatus}
            />
          )}

          {activeTab === 'housekeeping' && (
            <HousekeepingView 
              chambres={chambres}
              onToggleChambreAvailability={handleToggleChambreAvailability}
            />
          )}

          {activeTab === 'payments' && (
            <PaymentsView 
              reservations={reservations}
              chambres={chambres}
              clients={clients}
            />
          )}

          {activeTab === 'invoices' && (
            <InvoicesView 
              reservations={reservations}
              chambres={chambres}
              clients={clients}
            />
          )}

          {activeTab === 'staff' && (
            <StaffView />
          )}

          {activeTab === 'analytics' && (
            <ReportsView />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}

          {activeTab === 'springboot-code' && (
            <SpringBootView />
          )}

          {activeTab === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>
    </div>
  );
}
