import React, { useEffect, useRef, useState } from 'react';
import RobotModel from '../components/RobotModel';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const formRef = useRef(null);
  const imageRef = useRef(null);
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(imageRef.current, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' })
      .fromTo(formRef.current, { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.5');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      await signup({ username: form.username, email: form.email, password: form.password });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030014] flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-5xl overflow-hidden min-h-[600px] rounded-[40px] border border-white/[0.05] shadow-2xl">

        {/* Left Side: Branding */}
        <div ref={imageRef} className="w-full md:w-1/2 bg-[#0a0a1a] flex flex-col justify-center items-center p-12 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-cyan-600/20 blur-[80px] rounded-full pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-8 z-10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500"></div>
            <span className="text-2xl font-bold text-white">PromptSX</span>
          </div>
          <div className="w-full h-[400px] z-10">
            <RobotModel />
          </div>
          <p className="text-zinc-500 text-sm text-center mt-8 z-10">The premium marketplace for AI prompt engineers.</p>
        </div>

        {/* Right Side: Form */}
        <div ref={formRef} className="w-full md:w-1/2 bg-[#0d0d1f] p-12 md:p-16 flex flex-col justify-center rounded-l-[40px] md:rounded-l-[60px] border-l border-white/[0.05]">
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-zinc-500 text-sm mb-8">Join the PromptSX community</p>

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Username</label>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                placeholder="Enter your username"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">Confirm Password</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-sm text-zinc-500 text-center mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-400 hover:text-violet-300 font-medium">Log in</Link>
          </p>
          <Link to="/" className="flex items-center justify-center gap-1 text-sm text-zinc-600 hover:text-zinc-400 transition-colors mt-3">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Go to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Signup;
