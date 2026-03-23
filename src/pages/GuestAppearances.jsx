import { useState, useEffect } from 'react';
import { getGuestAppearances } from '../services/api';
import { FiStar, FiCalendar, FiUser } from 'react-icons/fi';

export default function GuestAppearances() {
  const [appearances, setAppearances] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGuestAppearances().then(r => setAppearances(r.data)).finally(() => setLoading(false));
  }, []);

  const filtered = filter ? appearances.filter(a => a.appearanceType === filter) : appearances;
  const types = ['CAMEO', 'GUEST', 'SPECIAL'];
  const typeColors = { CAMEO: 'badge-purple', GUEST: 'badge-blue', SPECIAL: 'badge-pink' };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">Guest Appearances</h1>
          <p className="text-gray-500">Prabhas cameos, guest roles & special appearances</p>
        </div>

        <div className="flex gap-2 mb-8 flex-wrap">
          <button onClick={() => setFilter('')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!filter ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-white bg-white/5'}`}>
            All
          </button>
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === t ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-white bg-white/5'}`}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_,i) => <div key={i} className="skeleton h-48" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a, i) => (
              <div key={a.id} className="glass-card p-6 animate-slideUp" style={{animationDelay:`${i*0.1}s`}}>
                <div className="flex items-start justify-between mb-4">
                  <span className={`badge ${typeColors[a.appearanceType] || 'badge-purple'}`}>
                    {a.appearanceType}
                  </span>
                  {a.year && <span className="flex items-center gap-1 text-xs text-gray-500"><FiCalendar /> {a.year}</span>}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{a.movieName}</h3>
                {a.mainHero && (
                  <p className="flex items-center gap-1 text-sm text-purple-400 mb-3"><FiUser /> Main Hero: {a.mainHero}</p>
                )}
                {a.description && <p className="text-sm text-gray-500">{a.description}</p>}
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎭</div>
            <p className="text-gray-500">No appearances found</p>
          </div>
        )}
      </div>
    </div>
  );
}
