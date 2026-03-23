import { useState, useEffect } from 'react';
import { getNews } from '../services/api';
import { FiCalendar, FiTag } from 'react-icons/fi';

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews().then(r => setNews(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold neon-text mb-2">Latest News</h1>
        <p className="text-gray-500 mb-8">Stay updated with all things Prabhas</p>

        {loading ? (
          <div className="space-y-6">{[...Array(3)].map((_,i) => <div key={i} className="skeleton h-40" />)}</div>
        ) : (
          <div className="space-y-6">
            {news.map((n, i) => (
              <article key={n.id} className="glass-card p-6 sm:p-8 animate-slideUp" style={{animationDelay:`${i*0.1}s`}}>
                <div className="flex items-center gap-3 mb-3">
                  {n.category && <span className="badge badge-blue flex items-center gap-1"><FiTag /> {n.category}</span>}
                  <span className="text-xs text-gray-600 flex items-center gap-1"><FiCalendar /> {new Date(n.createdAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-3">{n.title}</h2>
                <p className="text-gray-400 leading-relaxed">{n.content}</p>
              </article>
            ))}
          </div>
        )}

        {!loading && news.length === 0 && (
          <div className="text-center py-20"><div className="text-6xl mb-4">📰</div><p className="text-gray-500">No news available</p></div>
        )}
      </div>
    </div>
  );
}
