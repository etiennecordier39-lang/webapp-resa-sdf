import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Agenda from './pages/Agenda';
import Admin from './pages/Admin';
import Layout from './components/Layout';

// Composant pour protéger les routes
const PrivateRoute = ({ children, adminOnly = false }: { children: any, adminOnly?: boolean }) => {
  const { user, profile } = useAuth();
  
  if (!user) return <Navigate replace to="/login" />;
  if (adminOnly && profile?.role !== 'admin') return <Navigate replace to="/" />;
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            {/* Sous-routes enveloppées dans le Layout (Navbar) */}
            <Route index element={<Agenda />} />
            <Route path="admin" element={
              <PrivateRoute adminOnly>
                <Admin />
              </PrivateRoute>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;