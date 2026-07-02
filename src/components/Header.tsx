import React, { useState, useEffect } from 'react';
import { Search, Bell, MapPin, Globe, ChevronDown, CheckCircle2, AlertTriangle, Check, Trash2, BellOff } from 'lucide-react';

interface HeaderProps {
  notification: { type: 'success' | 'error'; message: string } | null;
  onClearNotification: () => void;
}

export default function Header({ notification, onClearNotification }: HeaderProps) {
  const [time, setTime] = useState(new Date());
  const [hotelProperty, setHotelProperty] = useState('Grand Mirage - Paris Elite');
  
  // Interactive dropdown states
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('FR');
  
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Nouvelle réservation', desc: 'Suite Royale par J. Kennedy (Ch. 104)', read: false, date: '11:02' },
    { id: '2', title: 'Statut Gouvernance', desc: 'Chambre 205 (Suite) inspectée & prête', read: false, date: '10:45' },
    { id: '3', title: 'Paiement Validé', desc: 'Arrhes reçues de 1 200 € pour Séjour #3029', read: true, date: '09:15' },
    { id: '4', title: 'Alerte Maintenance', desc: 'Vérification du minibar de la chambre 101', read: true, date: 'Hier' }
  ]);

  // Sync global notification banner events to the interactive history dropdown!
  useEffect(() => {
    if (notification) {
      const isDuplicate = notifications.some(n => n.desc === notification.message);
      if (!isDuplicate) {
        setNotifications(prev => [
          {
            id: 'notif-' + Date.now(),
            title: notification.type === 'success' ? 'Opération Réussie' : 'Alerte Système',
            desc: notification.message,
            read: false,
            date: 'À l\'instant'
          },
          ...prev
        ]);
      }
    }
  }, [notification]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const languages = [
    { code: 'FR', label: 'Français' },
    { code: 'EN', label: 'English' },
    { code: 'ES', label: 'Español' },
    { code: 'DE', label: 'Deutsch' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleDeleteNotif = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Search Bar / Property Selection */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Elite Hotel Selector */}
        <div className="relative">
          <div className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg px-3 py-1.5 flex items-center space-x-2 text-xs font-semibold text-slate-800 cursor-pointer transition-all">
            <MapPin className="w-4 h-4 text-[#D4AF37]" />
            <span>{hotelProperty}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        {/* Live Search */}
        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Rechercher réservations, chambres, clients..."
            className="w-full bg-slate-50 border border-slate-200 pl-9 pr-4 py-1.5 text-xs text-slate-800 rounded-lg focus:outline-hidden focus:border-slate-400 focus:bg-white placeholder-slate-400 transition-all font-sans"
          />
        </div>
      </div>

      {/* Audit Telemetry & Host Profile */}
      <div className="flex items-center justify-end space-x-4">
        {/* UTC Live clock */}
        <div className="text-right hidden sm:block">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
            Temps Opérationnel UTC
          </p>
          <p className="text-xs font-mono font-bold text-slate-700">
            {time.toISOString().replace('T', ' ').slice(0, 19)}
          </p>
        </div>

        {/* Bell with notification alerts status */}
        <div className="relative" id="notification-dropdown-container">
          <button 
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsLangOpen(false);
            }}
            id="notification-bell-btn"
            className="relative bg-slate-50 border border-slate-200 hover:bg-slate-100 p-2 rounded-full text-slate-600 transition-colors cursor-pointer flex items-center justify-center focus:outline-hidden"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 rounded-full border border-white text-[9px] font-bold text-white flex items-center justify-center font-mono">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Interactive Notifications Panel */}
          {isNotificationsOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 py-1 overflow-hidden animate-fade-in text-xs">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <span className="font-serif font-bold text-slate-800 text-sm">Notifications & Alertes</span>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      id="btn-mark-all-read"
                      className="text-[10px] font-bold text-[#D4AF37] hover:text-amber-700 transition-colors focus:outline-hidden"
                    >
                      Tout lire
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
                      <BellOff className="w-6 h-6 text-slate-300" />
                      <p className="text-xs">Aucune notification pour le moment.</p>
                    </div>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n.id}
                        onClick={() => {
                          setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item));
                        }}
                        className={`px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-3 ${!n.read ? 'bg-amber-50/20' : ''}`}
                      >
                        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${!n.read ? 'bg-rose-500 animate-pulse' : 'bg-slate-300'}`} />
                        <div className="flex-1 space-y-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`font-semibold truncate ${!n.read ? 'text-slate-900' : 'text-slate-600'}`}>
                              {n.title}
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono shrink-0">{n.date}</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed break-words">
                            {n.desc}
                          </p>
                          <div className="flex items-center gap-3 pt-1">
                            <button
                              onClick={(e) => handleToggleRead(n.id, e)}
                              className="text-[10px] text-slate-400 hover:text-slate-600 font-medium focus:outline-hidden"
                            >
                              {n.read ? 'Marquer non lu' : 'Marquer lu'}
                            </button>
                            <span className="text-slate-200 text-[10px]">•</span>
                            <button
                              onClick={(e) => handleDeleteNotif(n.id, e)}
                              className="text-[10px] text-rose-500 hover:text-rose-700 font-medium focus:outline-hidden"
                            >
                              Supprimer
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {notifications.length > 0 && (
                  <div className="px-4 py-2 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                    <button
                      onClick={handleClearAll}
                      id="btn-clear-all-notif"
                      className="text-[10px] font-bold text-slate-500 hover:text-rose-600 transition-colors py-1 focus:outline-hidden flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Tout effacer
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Client Language Selector */}
        <div className="relative" id="language-dropdown-container">
          <button 
            onClick={() => {
              setIsLangOpen(!isLangOpen);
              setIsNotificationsOpen(false);
            }}
            id="language-selector-btn"
            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg cursor-pointer hover:bg-slate-100 transition-all focus:outline-hidden"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-mono">{selectedLang}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {/* Language Selector Dropdown */}
          {isLangOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsLangOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-36 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 overflow-hidden animate-fade-in text-xs">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedLang(lang.code);
                      setIsLangOpen(false);
                    }}
                    id={`lang-option-${lang.code}`}
                    className={`w-full text-left px-4 py-2 flex items-center justify-between transition-colors focus:outline-hidden ${
                      selectedLang === lang.code 
                        ? 'bg-[#1E293B]/5 text-[#D4AF37] font-bold' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span>{lang.label}</span>
                    {selectedLang === lang.code ? (
                      <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                    ) : (
                      <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">{lang.code}</span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
