import { useState, useEffect } from 'react';
import { getFanPosts, createFanPost } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiHeart, FiEdit3, FiSend, FiUser } from 'react-icons/fi';

export default function FanZone() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '' });
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    getFanPosts().then(r => setPosts(r.data)).finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    createFanPost(form).then(r => {
      setPosts([r.data, ...posts]);
      setForm({ title: '', content: '' });
      setShowForm(false);
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold neon-text mb-2">Fan Zone</h1>
            <p className="text-gray-500">Share your love for Prabhas</p>
          </div>
          {isLoggedIn && (
            <button onClick={() => setShowForm(!showForm)} className="neon-btn"><FiEdit3 /> Write Post</button>
          )}
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="glass-card p-6 mb-8 animate-slideUp">
            <input type="text" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} placeholder="Post title" className="glass-input mb-4" required />
            <textarea value={form.content} onChange={(e) => setForm({...form, content: e.target.value})} placeholder="Share your thoughts..." className="glass-input mb-4" rows={5} required style={{resize:'vertical'}} />
            <div className="flex gap-3 justify-end">
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 rounded-xl text-gray-400">Cancel</button>
              <button type="submit" className="neon-btn"><FiSend /> Post</button>
            </div>
          </form>
        )}
        {loading ? <div className="space-y-6">{[...Array(3)].map((_,i) => <div key={i} className="skeleton h-40" />)}</div> : (
          <div className="space-y-6">
            {posts.map((p, i) => (
              <article key={p.id} className="glass-card p-6 animate-slideUp" style={{animationDelay:`${i*0.1}s`}}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>{p.user?.name?.charAt(0) || 'F'}</div>
                  <div><span className="font-semibold text-white">{p.user?.name || 'Fan'}</span><p className="text-xs text-gray-600">{new Date(p.createdAt).toLocaleDateString()}</p></div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-gray-400 leading-relaxed">{p.content}</p>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5">
                  <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-pink-400 transition-colors"><FiHeart /> {p.likes || 0}</button>
                </div>
              </article>
            ))}
          </div>
        )}
        {!loading && posts.length === 0 && <div className="text-center py-20 glass-card"><div className="text-6xl mb-4">✍️</div><p className="text-gray-500">No fan posts yet.</p></div>}
      </div>
    </div>
  );
}
