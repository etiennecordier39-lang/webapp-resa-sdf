import React, { useState } from 'react';
import { auth } from '../firebase/config';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err) {
      alert("Erreur d'authentification");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleLogin} className="p-8 bg-white rounded-2xl shadow-xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Réservation Salle</h2>
        <input 
          type="email" placeholder="Email" 
          className="w-full border p-3 rounded-lg mb-4"
          onChange={e => setEmail(e.target.value)}
        />
        <input 
          type="password" placeholder="Mot de passe" 
          className="w-full border p-3 rounded-lg mb-6"
          onChange={e => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700">
          Se connecter
        </button>
      </form>
    </div>
  );
};