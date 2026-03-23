import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiUser, FiArrowRight } from 'react-icons/fi';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = isRegister ? await register(form) : await login({ email: form.email, password: form.password });
      loginUser(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.08) 0%, transparent 70%)'}} />
      
      <div className="glass-card p-8 sm:p-10 w-full max-w-md relative z-10 animate-slideUp">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl font-black" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>P</div>
          <h1 className="text-2xl font-bold text-white">{isRegister ? 'Create Account' : 'Welcome Back'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isRegister ? 'Join the Prabhas fan community' : 'Sign in to your account'}</p>
        </div>

        {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Full Name" value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="glass-input pl-10" required />
            </div>
          )}
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="email" placeholder="Email address" value={form.email}
              onChange={(e) => setForm({...form, email: e.target.value})}
              className="glass-input pl-10" required />
          </div>
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="password" placeholder="Password" value={form.password}
              onChange={(e) => setForm({...form, password: e.target.value})}
              className="glass-input pl-10" required />
          </div>
          <button type="submit" disabled={loading} className="neon-btn w-full justify-center py-3 text-base">
            {loading ? 'Processing...' : isRegister ? 'Create Account' : 'Sign In'} <FiArrowRight />
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="text-sm text-gray-500 hover:text-purple-400 transition-colors">
            {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Register"}
          </button>
        </div>

        <div className="mt-4 text-center text-xs text-gray-600">
          <p>Demo: admin@prabhas.com / admin123</p>
          <p>Or: fan@prabhas.com / fan123</p>
        </div>
      </div>
    </div>
  );
}
