import { useState, useEffect } from 'react';
import { getMedia } from '../services/api';
import { FiImage, FiVideo, FiPlay } from 'react-icons/fi';

export default function Gallery() {
  const [media, setMedia] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    getMedia().then(r => setMedia(r.data)).finally(() => setLoading(false));
  }, []);

  const filtered = filter ? media.filter(m => m.type === filter) : media;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold neon-text mb-2">Media Gallery</h1>
        <p className="text-gray-500 mb-8">Posters, wallpapers, trailers & interviews</p>

        <div className="flex gap-2 mb-8">
          {[{v:'',l:'All',ic:<FiImage/>},{v:'IMAGE',l:'Images',ic:<FiImage/>},{v:'VIDEO',l:'Videos',ic:<FiVideo/>}].map(({v,l,ic}) => (
            <button key={v} onClick={() => setFilter(v)}
              className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === v ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-white bg-white/5'}`}>
              {ic}{l}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_,i) => <div key={i} className="skeleton h-56" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m, i) => (
              <div key={m.id} className="glass-card overflow-hidden group animate-slideUp cursor-pointer" style={{animationDelay:`${i*0.08}s`}}>
                {m.type === 'VIDEO' ? (
                  <div className="relative h-48" onClick={() => setSelectedVideo(m.url)}>
                    <div className="absolute inset-0 bg-dark-800 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>
                        <FiPlay className="text-white text-xl ml-1" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-48 overflow-hidden">
                    <img src={m.url || m.thumbnailUrl} alt={m.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => e.target.src='https://via.placeholder.com/400x200/1a1a25/a855f7?text=Image'} />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white truncate">{m.title}</h3>
                    <span className={`badge ${m.type === 'VIDEO' ? 'badge-blue' : 'badge-purple'} text-xs`}>{m.type}</span>
                  </div>
                  {m.category && <p className="text-xs text-gray-500 mt-1">{m.category}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}>
            <div className="w-full max-w-4xl aspect-video" onClick={e => e.stopPropagation()}>
              <iframe src={selectedVideo} className="w-full h-full rounded-2xl" allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" />
            </div>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20"><div className="text-6xl mb-4">🖼️</div><p className="text-gray-500">No media available</p></div>
        )}
      </div>
    </div>
  );
}
