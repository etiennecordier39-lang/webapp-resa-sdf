import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Motif } from '../types';
import { processReservation } from '../services/reservationService';

const ReservationForm = () => {
  const { profile } = useAuth();
  const [motifs, setMotifs] = useState<Motif[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedMotif, setSelectedMotif] = useState<Motif | null>(null);
  const [salle, setSalle] = useState<'petite' | 'grande'>('petite');

  useEffect(() => {
    // Charger les motifs créés par l'admin
    const fetchMotifs = async () => {
      const querySnapshot = await getDocs(collection(db, "motifs"));
      setMotifs(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Motif)));
    };
    fetchMotifs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !selectedMotif) return;

    try {
      const res = await processReservation(selectedDate, salle, selectedMotif, profile);
      alert(`Confirmé ! Prix calculé : ${res.prix}€`);
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md space-y-4">
      <h3 className="text-lg font-bold">Nouvelle demande</h3>
      
      <input type="date" required className="w-full border p-2 rounded" 
             onChange={e => setSelectedDate(e.target.value)} />

      <select className="w-full border p-2 rounded" onChange={e => setSalle(e.target.value as any)}>
        <option value="petite">Petite Salle</option>
        <option value="grande">Grande Salle</option>
      </select>

      <select className="w-full border p-2 rounded" required
              onChange={e => setSelectedMotif(motifs.find(m => m.id === e.target.value) || null)}>
        <option value="">-- Choisir un motif --</option>
        {motifs.map(m => <option key={m.id} value={m.id}>{m.label}</option>)}
      </select>

      <button className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">
        Réserver maintenant
      </button>
    </form>
  );
};