import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { Motif, UserProfile } from '../types';
import { Trash2, UserCog, Tag, Plus, Check, X } from 'lucide-react';

const Admin: React.FC = () => {
  const [motifs, setMotifs] = useState<Motif[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [newMotif, setNewMotif] = useState({ label: '', prixBase: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Ecoute en temps réel des motifs
    const qMotifs = query(collection(db, "motifs"), orderBy("label", "asc"));
    const unsubMotifs = onSnapshot(qMotifs, (snapshot) => {
      setMotifs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Motif)));
    });

    // 2. Ecoute en temps réel des utilisateurs
    const unsubUsers = onSnapshot(collection(db, "users"), (snapshot) => {
      setUsers(snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() } as UserProfile)));
      setLoading(false);
    });

    return () => {
      unsubMotifs();
      unsubUsers();
    };
  }, []);

  // Actions pour les MOTIFS
  const handleAddMotif = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMotif.label || newMotif.prixBase <= 0) return;
    await addDoc(collection(db, "motifs"), newMotif);
    setNewMotif({ label: '', prixBase: 0 });
  };

  const deleteMotif = async (id: string) => {
    if (window.confirm("Supprimer ce motif ?")) {
      await deleteDoc(doc(db, "motifs", id));
    }
  };

  // Actions pour les UTILISATEURS
  const updateUserField = async (uid: string, field: string, value: any) => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, { [field]: value });
  };

  if (loading) return <div className="p-10 text-center">Chargement des données admin...</div>;

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
        <UserCog className="text-blue-600" /> Panneau d'Administration
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SECTION GESTION DES MOTIFS */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Tag size={20} /> Motifs de réservation & Tarifs
          </h2>
          
          <form onSubmit={handleAddMotif} className="flex flex-wrap gap-3 mb-6 bg-gray-50 p-4 rounded-xl">
            <input 
              type="text" placeholder="Ex: Mariage" 
              className="flex-1 min-w-[150px] border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={newMotif.label}
              onChange={e => setNewMotif({...newMotif, label: e.target.value})}
            />
            <input 
              type="number" placeholder="Prix (€)" 
              className="w-24 border p-2 rounded-lg"
              value={newMotif.prixBase || ''}
              onChange={e => setNewMotif({...newMotif, prixBase: Number(e.target.value)})}
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors">
              <Plus size={24} />
            </button>
          </form>

          <div className="space-y-3">
            {motifs.map(m => (
              <div key={m.id} className="flex justify-between items-center p-3 border rounded-xl hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-800">{m.label}</p>
                  <p className="text-sm text-blue-600 font-semibold">{m.prixBase} € (base)</p>
                </div>
                <button onClick={() => deleteMotif(m.id)} className="text-red-400 hover:text-red-600 p-2">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION GESTION DES UTILISATEURS */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <UserCog size={20} /> Utilisateurs & Permissions
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-400 text-sm uppercase border-b">
                  <th className="pb-3 font-medium">Utilisateur</th>
                  <th className="pb-3 font-medium text-center">Habitant</th>
                  <th className="pb-3 font-medium text-center">Rôle</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map(u => (
                  <tr key={u.uid} className="hover:bg-gray-50">
                    <td className="py-4">
                      <p className="text-sm font-medium text-gray-900">{u.email}</p>
                      <p className="text-xs text-gray-500">ID: {u.uid.substring(0,8)}...</p>
                    </td>
                    <td className="py-4 text-center">
                      <button 
                        onClick={() => updateUserField(u.uid, 'isLocal', !u.isLocal)}
                        className={`p-1 rounded-md transition-colors ${u.isLocal ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}
                      >
                        {u.isLocal ? <Check size={18} /> : <X size={18} />}
                      </button>
                    </td>
                    <td className="py-4 text-center">
                      <select 
                        value={u.role}
                        onChange={(e) => updateUserField(u.uid, 'role', e.target.value)}
                        className="text-sm border rounded-lg p-1 bg-white"
                      >
                        <option value="reservation">Réservation</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Admin;