import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Faculty from './pages/Faculty';
import Student from './pages/Student';
import Auditoriums from './pages/Auditoriums';
import Booking from './pages/Booking';
import Events from './pages/Events';
import { ROLES, clearSession, getStoredSession } from './data/authData';

const ROLE_ROUTES = {
  [ROLES.ADMIN]: '/admin',
  [ROLES.FACULTY]: '/faculty',
  [ROLES.STUDENT]: '/student',
};

function App() {
  const [currentUser, setCurrentUser] = useState(() => getStoredSession());
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setCurrentUser(getStoredSession());
  }, [location.pathname]);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    const targetRoute = ROLE_ROUTES[user.role] || '/';
    navigate(targetRoute);
  };

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <Navbar currentUser={currentUser} onLogout={handleLogout} />

      <div className="app-body">
        <Sidebar currentUser={currentUser} />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home currentUser={currentUser} />} />
            <Route
              path="/login"
              element={
                <div className="login-route">
                  <Login onLoginSuccess={handleLoginSuccess} />
                </div>
              }
            />
            <Route path="/admin" element={<Admin />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/student" element={<Student />} />
            <Route path="/auditoriums" element={<Auditoriums />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/events" element={<Events />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
