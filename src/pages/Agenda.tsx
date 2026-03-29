import React, { useEffect, useState } from 'react';
import { db } from '../firebase/config';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { Reservation } from '../types';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';

const Agenda: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    const q = query(collection(db, "reservations"));
    return onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reservation));
      setReservations(data);
    });
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <CalendarIcon /> Planning de la Salle
        </h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={20} /> Nouvelle Réservation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reservations.map((res) => (
          <div key={res.id} className="border p-4 rounded-xl shadow-sm bg-white border-l-4 border-l-blue-500">
            <p className="font-bold text-lg">{res.date}</p>
            <p className="text-gray-600 text-sm italic">{res.typeSalle === 'grande' ? 'Grande Salle' : 'Petite Salle'}</p>
            <div className="mt-2 text-sm">
              <span className="bg-gray-100 px-2 py-1 rounded">{res.userEmail}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Agenda;