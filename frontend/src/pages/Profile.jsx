import React, { useEffect, useState } from 'react';
import PromptCard from '../components/PromptCard';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return navigate('/login');
    api.getUserPrompts(user._id)
      .then((data) => setPrompts(data.prompts))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  const initials = user.username?.slice(0, 2).toUpperCase();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-16 border-b border-slate-800 pb-12">
        <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold">
          {initials}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{user.username}</h1>
          <p className="text-slate-400">{user.bio || 'AI Enthusiast & Prompt Engineer'}</p>
          <p className="text-slate-500 text-sm mt-1">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-5 py-2 rounded-lg transition-colors"
        >
          Log Out
        </button>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-white mb-6 border-b border-slate-800 pb-2 inline-block">My Prompts</h2>
        {loading && <p className="text-slate-400">Loading...</p>}
        {!loading && prompts.length === 0 && (
          <p className="text-slate-400">You haven't created any prompts yet.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prompts.map((prompt) => (
            <PromptCard
              key={prompt._id}
              id={prompt._id}
              title={prompt.title}
              preview={prompt.description}
              tags={prompt.tags}
              likes={prompt.likeCount}
              content={prompt.content}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
