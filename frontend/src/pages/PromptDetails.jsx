import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useParams } from 'react-router-dom';
import { animateFadeUp } from '../animations/animations';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

const PromptDetails = () => {
  const contentRef = useRef(null);
  const { id } = useParams();
  const { user } = useAuth();
  const [prompt, setPrompt] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Promise.all([api.getPrompt(id), api.getComments(id)])
      .then(([promptData, commentData]) => {
        setPrompt(promptData.prompt);
        setComments(commentData.comments || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!loading && contentRef.current) {
      const ctx = gsap.context(() => animateFadeUp(contentRef.current));
      return () => ctx.revert();
    }
  }, [loading]);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = async () => {
    if (!user) return;
    const data = await api.likePrompt(id);
    setPrompt(data.prompt);
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim() || !user) return;
    const data = await api.addComment(id, { content: comment });
    setComments([...comments, data.comment]);
    setComment('');
  };

  if (loading) return <p className="text-slate-400 text-center py-20">Loading...</p>;
  if (!prompt) return <p className="text-slate-400 text-center py-20">Prompt not found.</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div ref={contentRef} className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-white mb-4">{prompt.title}</h1>

        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-800">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-bold text-indigo-300">
            {prompt.author?.username?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">{prompt.author?.username}</p>
            <p className="text-xs text-slate-500">{new Date(prompt.createdAt).toLocaleDateString()}</p>
          </div>
          <button onClick={handleLike} className="ml-auto text-zinc-500 hover:text-fuchsia-500 transition-colors flex items-center gap-1.5 text-sm font-medium">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            {prompt.likeCount}
          </button>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-end mb-2">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Prompt String</h3>
            <button
              onClick={handleCopy}
              className="text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              {copied ? 'Copied!' : 'Copy Prompt'}
            </button>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-sm text-slate-300 whitespace-pre-wrap">
            {prompt.content}
          </div>
        </div>

        <div className="flex gap-2 mb-12">
          {prompt.tags?.map((tag, i) => (
            <span key={i} className="bg-slate-800 text-slate-300 text-xs px-3 py-1 rounded-full">{tag}</span>
          ))}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Comments ({comments.length})</h3>
          {comments.map((c, i) => (
            <div key={i} className="mb-3 bg-slate-950 rounded-lg px-4 py-3 text-sm text-slate-300">
              <span className="font-medium text-indigo-400 mr-2">{c.author?.username}</span>
              {c.content}
            </div>
          ))}
          {user && (
            <form onSubmit={handleComment} className="mt-4 flex gap-2">
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm">
                Post
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromptDetails;
