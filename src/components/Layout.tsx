import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase/config';
import { LogOut, Calendar, Settings } from 'lucide-react';

const Layout = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="flex gap-8 items-center">
          <span className="font-bold text-xl text-blue-600 italic">MaSalle.io</span>
          <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <Calendar size={18} /> Agenda
          </Link>
          
          {/* Condition pour l'onglet Admin */}
          {profile?.role === 'admin' && (
            <Link to="/admin" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <Settings size={18} /> Administration
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{profile?.email}</span>
          <button onClick={handleLogout} className="text-red-500 p-2 hover:bg-red-50 rounded-full">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 container mx-auto py-6">
        <Outlet /> {/* C'est ici que les pages Agenda ou Admin s'affichent */}
      </main>
    </div>
  );
};

export default Layout;