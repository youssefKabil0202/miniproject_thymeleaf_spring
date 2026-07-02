export enum RoomType {
  SINGLE = 'SINGLE',
  DOUBLE = 'DOUBLE',
  SUITE = 'SUITE'
}

export enum ReservationStatus {
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  CHECKED_OUT = 'CHECKED_OUT',
  CANCELLED = 'CANCELLED'
}

export interface Chambre {
  id: string; // generated
  numero: string;
  type: RoomType;
  prixNuit: number;
  disponible: boolean;
}

export interface Client {
  id: string; // generated
  nom: string;
  passeport: string;
}

export interface Reservation {
  id: string; // generated
  checkIn: string; // 'YYYY-MM-DD'
  checkOut: string; // 'YYYY-MM-DD'
  statut: ReservationStatus;
  total: number; // calculated automatically
  chambreId: string;
  clientId: string;
}

export interface StatsDashboard {
  totalRooms: number;
  availableRooms: number;
  occupancyRate: number; // calculated for a given period
  revPar: number; // Revenue Per Available Room
  revenueByRoomType: {
    SINGLE: number;
    DOUBLE: number;
    SUITE: number;
  };
}
