export type Role = 'admin' | 'reservation';

export interface UserProfile {
  uid: string;
  email: string;
  role: Role;
  isLocal: boolean; // Habitant de la commune
}

export interface Motif {
  id: string;
  label: string;
  prixBase: number;
}

export interface Reservation {
  id?: string;
  date: string; // Format YYYY-MM-DD
  typeSalle: 'petite' | 'grande';
  motifId: string;
  userId: string;
  userEmail: string;
  prix: number;
}