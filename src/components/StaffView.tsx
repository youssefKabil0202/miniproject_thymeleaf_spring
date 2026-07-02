import React from 'react';
import { Shield, Sparkles, Phone, Mail, Clock, Check } from 'lucide-react';

export default function StaffView() {
  const staff = [
    {
      id: 'st-01',
      name: 'Sébastien Roche',
      role: 'Concierge en Chef',
      status: 'En Service',
      shift: '08:00 - 18:00',
      phone: '+33 6 45 92 10 24',
      badge: 'Golden Keys Certified',
      email: 's.roche@mirage-palace.fr'
    },
    {
      id: 'st-02',
      name: 'Elena Rostova',
      role: 'Superviseure Gouvernance',
      status: 'En Service',
      shift: '07:30 - 16:30',
      phone: '+33 6 89 12 45 78',
      badge: 'Executive Cleanliness Audit',
      email: 'e.rostova@mirage-palace.fr'
    },
    {
      id: 'st-03',
      name: 'Jean-Paul Gaultier',
      role: 'Hôte d\'Accueil Desk',
      status: 'Repos',
      shift: 'N/A',
      phone: '+33 7 12 45 90 23',
      badge: 'Multi-lingual Elite Reception',
      email: 'jp.gaultier@mirage-palace.fr'
    },
    {
      id: 'st-04',
      name: 'Gabrielle Chanel',
      role: 'Directrice de Palace',
      status: 'A distance (SLA)',
      shift: '09:00 - 19:00',
      phone: '+33 1 45 98 12 00',
      badge: 'Oracle Hospitality Master Certified',
      email: 'g.chanel@mirage-palace.fr'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div>
        <h1 className="font-serif font-semibold text-2xl text-slate-800 tracking-tight">
          Gestion des Équipes & Tour de Roster
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Suivi des quarts de travail des concierges Clefs d'Or, gouvernantes de palace, et auditeurs de nuit.
        </p>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {staff.map((employee) => (
          <div 
            key={employee.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex items-start gap-4"
          >
            {/* Left Initials Circle */}
            <div className={`w-12 h-12 rounded-full font-serif font-black text-xs flex items-center justify-center flex-none border uppercase ${
              employee.status === 'En Service' 
                ? 'bg-[#0F172A] text-[#D4AF37] border-[#D4AF37]/35' 
                : 'bg-slate-50 text-slate-400 border-slate-200'
            }`}>
              {employee.name.split(' ').map(n => n[0]).join('')}
            </div>

            {/* Employee Information */}
            <div className="space-y-2 flex-grow min-w-0">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="font-serif font-semibold text-slate-800 text-base leading-none">
                    {employee.name}
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-[#D4AF37] mt-1.5 block">
                    {employee.role}
                  </span>
                </div>

                {/* Status Indicator Badge */}
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                  employee.status === 'En Service' 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-250/50' 
                    : employee.status === 'Repos' 
                    ? 'bg-slate-50 text-slate-400 border border-slate-200'
                    : 'bg-blue-50 text-blue-600 border border-blue-200/50'
                }`}>
                  {employee.status}
                </span>
              </div>

              {/* Badges / Certifications labels */}
              <div className="bg-slate-50/50 px-3 py-1.5 rounded-lg border border-slate-100 flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold font-serif italic">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                {employee.badge}
              </div>

              {/* Roster shift hours, phone links */}
              <div className="text-xs text-slate-500 font-mono space-y-1 pt-1">
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Quart d'activité : <span className="font-bold text-slate-700">{employee.shift}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  Ligne directe : <span className="text-slate-600">{employee.phone}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
