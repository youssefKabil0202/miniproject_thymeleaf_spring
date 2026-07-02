import React, { useState, useMemo } from 'react';
import { Reservation, Chambre, Client } from '../types';
import { Receipt, FileText, Printer, CheckCircle, Smartphone, MapPin, Mail, Sparkles } from 'lucide-react';

interface InvoicesProps {
  reservations: Reservation[];
  chambres: Chambre[];
  clients: Client[];
}

export default function InvoicesView({ reservations, chambres, clients }: InvoicesProps) {
  const [selectedBookingId, setSelectedBookingId] = useState<string>(reservations[0]?.id ?? '');

  const invoiceData = useMemo(() => {
    if (!selectedBookingId) return null;
    const booking = reservations.find(r => r.id === selectedBookingId);
    if (!booking) return null;

    const guest = clients.find(cl => cl.id === booking.clientId);
    const room = chambres.find(ch => ch.id === booking.chambreId);

    // Calculate nights counts
    const start = new Date(booking.checkIn);
    const end = new Date(booking.checkOut);
    const diff = end.getTime() - start.getTime();
    const nights = Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)));

    // VAT simulation (20% french VAT on luxury hospitality services)
    const totalHT = +(booking.total / 1.20).toFixed(2);
    const vatAmount = +(booking.total - totalHT).toFixed(2);

    return {
      invoiceNo: `INV-2026-${booking.id.replace('res-', '')}`,
      date: new Date().toISOString().split('T')[0],
      checkIn: booking.checkIn,
      checkOut: booking.checkOut,
      nights,
      guestName: guest?.nom ?? 'Client Inconnu',
      passport: guest?.passeport ?? 'N/A',
      roomNo: room?.numero ?? 'N/A',
      roomType: room?.type ?? 'SINGLE',
      priceNuit: room?.prixNuit ?? 0,
      totalTTC: booking.total,
      totalHT,
      vatAmount,
      status: booking.statut
    };
  }, [selectedBookingId, reservations, chambres, clients]);

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Facturation Électronique (Folio Hôtelier)
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Émission de quittances de séjour conformes aux réglementations nationales.
        </p>
      </div>

      {/* Invoice Selector form */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-4">
        <label className="text-xs uppercase font-bold text-slate-400 font-mono tracking-wider shrink-0">
          Sélectionner le dossier :
        </label>
        <select
          value={selectedBookingId}
          onChange={(e) => setSelectedBookingId(e.target.value)}
          className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold py-2 px-3 rounded-lg focus:outline-hidden focus:border-slate-400 transition-all font-sans"
        >
          <option value="" disabled>-- Sélectionner un dossier client --</option>
          {reservations.map(r => {
            const guest = clients.find(cl => cl.id === r.clientId);
            return (
              <option key={r.id} value={r.id}>
                {guest?.nom ?? 'Inconnu'} - Chambre {chambres.find(ch => ch.id === r.chambreId)?.numero} ({r.checkIn})
              </option>
            );
          })}
        </select>

        {invoiceData && (
          <button
            onClick={() => window.print()}
            className="ml-auto bg-[#0F172A] hover:bg-slate-800 text-[#D4AF37] text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Imprimer Folio
          </button>
        )}
      </div>

      {/* The high-fidelity Luxury Invoice Folio Card */}
      {invoiceData ? (
        <div className="bg-white max-w-2xl mx-auto rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-8 space-y-6 text-slate-800 print:border-none print:shadow-none font-sans">
          {/* Logo brand print frame */}
          <div className="flex justify-between items-start border-b border-slate-100 pb-6">
            <div>
              <div className="flex items-center gap-2 text-[#0F172A]">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <span className="font-serif font-bold text-xl tracking-widest uppercase">MIRAGE PALACE</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-1 uppercase font-mono space-y-0.5">
                <p className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#D4AF37]" /> 8 Avenue Montaigne, 75008 Paris, France</p>
                <p className="flex items-center gap-1"><Mail className="w-3 h-3 text-[#D4AF37]" /> concierge@mirage-palace.fr</p>
              </div>
            </div>

            <div className="text-right">
              <span className="block text-xs uppercase font-mono font-bold tracking-widest text-[#D4AF37]">QUITTANCE DE FACTURATION</span>
              <p className="font-mono text-xs font-bold text-slate-700 mt-1">{invoiceData.invoiceNo}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Date d'édition : {invoiceData.date}</p>
            </div>
          </div>

          {/* Guest and stay coordinates details */}
          <div className="grid grid-cols-2 gap-6 bg-slate-50/50 p-4 border border-slate-100 rounded-xl text-xs text-slate-700">
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1.5">DÉBITEUR (CLIENT)</span>
              <span className="font-serif font-semibold text-slate-850 text-sm block">{invoiceData.guestName}</span>
              <span className="text-slate-400 font-mono mt-0.5 block">N° Passeport : {invoiceData.passport}</span>
            </div>

            <div className="border-l border-slate-200 pl-6">
              <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider mb-1.5">COORDONNÉES DU SÉJOUR</span>
              <span className="block font-bold">Chambre {invoiceData.roomNo} ({invoiceData.roomType})</span>
              <span className="text-slate-500 font-mono mt-0.5 block">Dates: {invoiceData.checkIn} au {invoiceData.checkOut}</span>
              <span className="text-[#D4AF37] font-serif italic font-bold mt-1 block">Séjour de {invoiceData.nights} nuitée(s)</span>
            </div>
          </div>

          {/* Breakdown table list */}
          <div className="space-y-4">
            <span className="block text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Lignes de prestations</span>
            
            <div className="border border-slate-100 rounded-xl overflow-hidden text-xs">
              <div className="grid grid-cols-12 bg-slate-50 p-3 font-semibold text-slate-500 border-b border-slate-100">
                <div className="col-span-6">Prestation</div>
                <div className="col-span-2 text-center">Quantité (Nuits)</div>
                <div className="col-span-2 text-right">Prix Unitaire</div>
                <div className="col-span-2 text-right">Total TTC</div>
              </div>

              <div className="grid grid-cols-12 p-3 items-center border-b border-slate-50">
                <div className="col-span-6">
                  <span className="block font-bold">Hébergement - Formule Classique</span>
                  <span className="text-[10px] text-slate-400 font-serif italic">Prestation d'hébergement pour la chambre {invoiceData.roomNo}</span>
                </div>
                <div className="col-span-2 text-center font-mono font-semibold">{invoiceData.nights}</div>
                <div className="col-span-2 text-right font-mono">{invoiceData.priceNuit} €</div>
                <div className="col-span-2 text-right font-mono font-bold text-slate-900">{invoiceData.totalTTC} €</div>
              </div>

              {/* Tax calculations and totals */}
              <div className="bg-slate-50/50 p-4 space-y-1.5 border-t border-slate-100">
                <div className="flex justify-between text-slate-500">
                  <span>Total Hors Taxes (H.T.)</span>
                  <span className="font-mono">{invoiceData.totalHT} €</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>TVA Interne (20%)</span>
                  <span className="font-mono">{invoiceData.vatAmount} €</span>
                </div>
                <div className="flex justify-between font-serif font-black text-slate-850 text-sm pt-2 border-t border-slate-100/80">
                  <span>NET À PAYER (TOTAL T.T.C.)</span>
                  <span className="font-mono text-lg text-[#D4AF37]">{invoiceData.totalTTC} €</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status of payment */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-semibold">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              Facture acquittée et réglée
            </div>
            
            <p className="text-[10px] text-slate-400 font-mono uppercase font-bold text-right leading-relaxed pr-2">
              Merci pour votre fidélité au sein de Mirage Palace.<br />
              <span className="text-[#D4AF37]">MEMBRE DU RÉSEAU GRAND MIRAGE ELITE HOTELS</span>
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-400 font-serif italic text-xs">
          Veuillez sélectionner ou créer une réservation pour afficher et imprimer le folio de facturation.
        </div>
      )}
    </div>
  );
}
