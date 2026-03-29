import { doc, getDoc, setDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { Reservation, UserProfile, Motif } from "../types";

export const processReservation = async (
  date: string,
  typeSalle: 'petite' | 'grande',
  motif: Motif,
  userProfile: UserProfile
) => {
  const docRef = doc(db, "reservations", date);

  // 1. Calcul du prix selon tes critères
  let prixFinal = motif.prixBase;
  
  // Majoration Grande Salle (ex: +50%)
  if (typeSalle === 'grande') prixFinal *= 1.5;
  
  // Majoration Hors-Commune (ex: +100%)
  if (!userProfile.isLocal) prixFinal *= 2;

  // 2. Tentative d'écriture (La règle de sécurité !exists fera le reste)
  try {
    await setDoc(docRef, {
      date,
      typeSalle,
      motifId: motif.id,
      motifLabel: motif.label,
      userId: userProfile.uid,
      userEmail: userProfile.email,
      prix: prixFinal,
      status: 'confirmé',
      createdAt: new Date().toISOString()
    });
    return { success: true, prix: prixFinal };
  } catch (error: any) {
    if (error.code === 'permission-denied') {
      throw new Error("Cette date est déjà réservée ou indisponible.");
    }
    throw error;
  }
};