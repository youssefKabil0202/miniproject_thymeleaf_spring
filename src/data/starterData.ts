import { Chambre, Client, Reservation, RoomType, ReservationStatus } from '../types';

export const INITIAL_CHAMBRES: Chambre[] = [
  { id: 'ch-1', numero: '101', type: RoomType.SINGLE, prixNuit: 80, disponible: true },
  { id: 'ch-2', numero: '102', type: RoomType.DOUBLE, prixNuit: 120, disponible: true },
  { id: 'ch-3', numero: '103', type: RoomType.DOUBLE, prixNuit: 135, disponible: true },
  { id: 'ch-4', numero: '201', type: RoomType.SUITE, prixNuit: 250, disponible: true },
  { id: 'ch-5', numero: '202', type: RoomType.SUITE, prixNuit: 300, disponible: false },
  { id: 'ch-6', numero: '104', type: RoomType.SINGLE, prixNuit: 85, disponible: true },
];

export const INITIAL_CLIENTS: Client[] = [
  { id: 'cl-1', nom: 'Jean Dupont', passeport: 'FR847291' },
  { id: 'cl-2', nom: 'Marie Curie', passeport: 'PL938174' },
  { id: 'cl-3', nom: 'Alice Smith', passeport: 'US777218' },
  { id: 'cl-4', nom: 'Youssef Al-Fahd', passeport: 'AE444812' }
];

export const INITIAL_RESERVATIONS: Reservation[] = [
  {
    id: 'res-1',
    clientId: 'cl-1',
    chambreId: 'ch-1',
    checkIn: '2026-06-01',
    checkOut: '2026-06-05',
    statut: ReservationStatus.CHECKED_OUT,
    total: 320 // 4 * 80
  },
  {
    id: 'res-2',
    clientId: 'cl-2',
    chambreId: 'ch-2',
    checkIn: '2026-06-04',
    checkOut: '2026-06-08',
    statut: ReservationStatus.CHECKED_IN,
    total: 480 // 4 * 120
  },
  {
    id: 'res-3',
    clientId: 'cl-3',
    chambreId: 'ch-4',
    checkIn: '2026-06-10',
    checkOut: '2026-06-15',
    statut: ReservationStatus.CONFIRMED,
    total: 1250 // 5 * 250
  },
  {
    id: 'res-4',
    clientId: 'cl-4',
    chambreId: 'ch-3',
    checkIn: '2026-06-02',
    checkOut: '2026-06-05',
    statut: ReservationStatus.CONFIRMED,
    total: 405 // 3 * 135
  }
];
