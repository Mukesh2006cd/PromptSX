import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
  const { pathname } = useLocation();
  const hideNav = pathname === '/login' || pathname === '/signup' || pathname === '/explore';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {!hideNav && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!hideNav && <Footer />}
    </div>
  );
};

export default MainLayout;
