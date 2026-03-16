import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Sidebar from '../components/Sidebar';
import PromptCard from '../components/PromptCard';
import { animateStaggerCards } from '../animations/animations';
import { api } from '../api';

const Explore = () => {
  const feedRef = useRef(null);
  const [prompts, setPrompts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPrompts = async (searchTerm = '') => {
    setLoading(true);
    setError('');
    try {
      const params = searchTerm ? { search: searchTerm } : {};
      const data = await api.getPrompts(params);
      setPrompts(data.prompts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  useEffect(() => {
    if (!loading && prompts.length > 0) {
      const ctx = gsap.context(() => {
        animateStaggerCards(feedRef.current, '.prompt-card');
      }, feedRef);
      return () => ctx.revert();
    }
  }, [loading, prompts]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPrompts(search);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
      <Sidebar />
      <div className="flex-1">
        <form onSubmit={handleSearch} className="mb-8 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts by keyword or tool..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </form>

        {loading && <p className="text-slate-400 text-center py-12">Loading prompts...</p>}
        {error && <p className="text-red-400 text-center py-12">{error}</p>}
        {!loading && prompts.length === 0 && (
          <p className="text-slate-400 text-center py-12">No prompts found.</p>
        )}

        <div ref={feedRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {prompts.map((prompt) => (
            <div key={prompt._id} className="prompt-card">
              <PromptCard
                id={prompt._id}
                title={prompt.title}
                preview={prompt.description}
                tags={prompt.tags}
                likes={prompt.likeCount}
                content={prompt.content}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Explore;
