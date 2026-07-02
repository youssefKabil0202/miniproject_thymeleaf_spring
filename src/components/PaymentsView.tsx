import React, { useMemo, useState } from 'react';
import { CreditCard, ArrowDownRight, Printer, Search, Download, ShieldCheck, Receipt } from 'lucide-react';
import { Chambre, Client, Reservation } from '../types';

interface PaymentsViewProps {
  reservations: Reservation[];
  chambres: Chambre[];
  clients: Client[];
}

export default function PaymentsView({ reservations, chambres, clients }: PaymentsViewProps) {
  const [filterText, setFilterText] = useState('');

  // Calculate total transactions
  const paymentsLedger = useMemo(() => {
    return reservations.map((res, idx) => {
      const guest = clients.find(cl => cl.id === res.clientId);
      const room = chambres.find(cb => cb.id === res.chambreId);
      
      // Seed mockup credit card details
      const cardType = idx % 3 === 0 ? 'Visa Gold' : idx % 3 === 1 ? 'Mastercard Elite' : 'Amex Platinum';
      const cardNumber = `•••• •••• •••• ${1254 + (idx * 17)}`;
      
      return {
        id: `tx-${res.id.replace('res-', '')}`,
        clientName: guest?.nom ?? 'Client Inconnu',
        passport: guest?.passeport ?? 'N/A',
        total: res.total,
        status: res.statut,
        date: res.checkIn,
        cardType,
        cardNumber
      };
    });
  }, [reservations, chambres, clients]);

  const filteredPayments = useMemo(() => {
    if (!filterText.trim()) return paymentsLedger;
    const lower = filterText.toLowerCase();
    return paymentsLedger.filter(p => p.clientName.toLowerCase().includes(lower) || p.id.includes(lower));
  }, [paymentsLedger, filterText]);

  const totalCollected = useMemo(() => {
    return filteredPayments
      .filter(p => p.status !== 'CANCELLED')
      .reduce((sum, current) => sum + current.total, 0);
  }, [filteredPayments]);

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
            Transactions & Grand Livre Financier
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Suivi des paiements, encaissements de cartes de crédit et écritures journalières de facturation.
          </p>
        </div>

        {/* Total collected balance card */}
        <div className="bg-[#0F172A] border border-slate-100 p-4 rounded-xl flex items-center gap-4 shadow-sm text-white flex-none">
          <div>
            <span className="block text-[9px] font-bold text-[#D4AF37] font-mono tracking-wider uppercase">BALANCE GÉNÉRALE DU COMPTE</span>
            <span className="text-xl font-serif font-semibold text-white">{totalCollected} €</span>
          </div>
          <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-400">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Control filters bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Rechercher par acheteur, ID transaction..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 pl-9 pr-4 py-2 text-slate-800 rounded-lg text-xs focus:outline-hidden"
          />
        </div>

        <button 
          onClick={() => alert("Grand Livre comptable exporté au format CSV (Simulé).")}
          className="text-xs text-[#0F172A] font-semibold border border-slate-200 hover:bg-slate-50 px-4 py-2 rounded-lg transition-all flex items-center gap-2 cursor-pointer bg-white"
        >
          <Download className="w-3.5 h-3.5" />
          Exporter CSV
        </button>
      </div>

      {/* Structured Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                <th className="px-6 py-4">ID Transaction</th>
                <th className="px-6 py-4">Créancier / Dépositaire</th>
                <th className="px-6 py-4">Méthode de règlement</th>
                <th className="px-6 py-4 text-right">Montant</th>
                <th className="px-6 py-4 text-center">Date encaissement</th>
                <th className="px-6 py-4 text-center">État financier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-mono">
                    Aucune transaction de paiement enregistrée.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-slate-500">{p.id}</td>
                    <td className="px-6 py-4">
                      <span className="font-serif font-semibold block text-slate-800">{p.clientName}</span>
                      <span className="text-slate-400 text-[10px] font-mono">{p.passport}</span>
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold">
                      <span className="flex items-center gap-1.5 text-slate-600">
                        <CreditCard className="w-4 h-4 text-slate-400 stroke-[1.5]" />
                        {p.cardType} ({p.cardNumber})
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-[#D4AF37] text-sm">
                      {p.total} €
                    </td>
                    <td className="px-6 py-4 text-center font-mono font-medium text-slate-500">{p.date}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold font-mono ${
                        p.status === 'CANCELLED' ? 'bg-red-50 text-red-500 border border-red-200' :
                        p.status === 'CHECKED_OUT' ? 'bg-slate-50 text-slate-500 border border-slate-200' :
                        'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      }`}>
                        {p.status === 'CANCELLED' ? 'Remboursé / Annulé' : 'Validé / Réglé'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
