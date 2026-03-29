import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc, onSnapshot } from 'firebase/firestore';
import { Motif } from '../types';

const Admin: React.FC = () => {
  const [motifs, setMotifs] = useState<Motif[]>([]);
  const [newMotif, setNewMotif] = useState({ label: '', prixBase: 0 });

  useEffect(() => {
    return onSnapshot(collection(db, "motifs"), (snapshot) => {
      setMotifs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Motif)));
    });
  }, []);

  const handleAddMotif = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, "motifs"), newMotif);
    setNewMotif({ label: '', prixBase: 0 });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Administration</h1>

      <section className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Gestion des Motifs & Tarifs</h2>
        <form onSubmit={handleAddMotif} className="flex gap-4 mb-6">
          <input 
            type="text" placeholder="Ex: Mariage" 
            className="border p-2 rounded flex-1"
            value={newMotif.label}
            onChange={e => setNewMotif({...newMotif, label: e.target.value})}
          />
          <input 
            type="number" placeholder="Prix base (€)" 
            className="border p-2 rounded w-32"
            value={newMotif.prixBase}
            onChange={e => setNewMotif({...newMotif, prixBase: Number(e.target.value)})}
          />
          <button className="bg-green-600 text-white px-4 py-2 rounded">Ajouter</button>
        </form>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Motif</th>
              <th className="py-2">Prix de base</th>
            </tr>
          </thead>
          <tbody>
            {motifs.map(m => (
              <tr key={m.id} className="border-b">
                <td className="py-2">{m.label}</td>
                <td className="py-2">{m.prixBase} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Admin;