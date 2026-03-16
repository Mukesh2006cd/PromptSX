import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 py-4 sm:px-6 lg:px-8 pointer-events-none">
      <nav className="max-w-7xl mx-auto backdrop-blur-xl bg-[#030014]/50 border border-white/[0.05] rounded-full px-6 py-3 flex justify-between items-center shadow-2xl shadow-black/50 pointer-events-auto">

        <Link to="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"></div>
          PromptSX
        </Link>

        <div className="hidden md:flex space-x-8 items-center bg-white/[0.02] px-6 py-2 rounded-full border border-white/[0.05]">
          <Link to="/explore" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Explore</Link>
          <Link to="/about" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">About</Link>
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <Link to="/profile" className="hidden sm:flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">
                {user.username?.slice(0, 2).toUpperCase()}
              </div>
              {user.username}
            </Link>
          ) : (
            <Link to="/login" className="hidden sm:block text-sm font-medium text-zinc-400 hover:text-white transition-colors">Log in</Link>
          )}
          <Link to="/create" className="text-sm font-semibold text-black bg-white hover:bg-zinc-200 px-5 py-2 rounded-full transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Create
          </Link>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;
