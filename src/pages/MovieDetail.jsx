import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovie, getComments, addComment, getScripts, getOtt, toggleFavorite, getFavorites, getCollaborations } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FiHeart, FiSend, FiPlay, FiMonitor, FiExternalLink, FiStar, FiUsers, FiBookOpen } from 'react-icons/fi';

export default function MovieDetail() {
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [scripts, setScripts] = useState([]);
  const [ott, setOtt] = useState([]);
  const [collabs, setCollabs] = useState([]);
  const [isFav, setIsFav] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getMovie(id),
      getComments(id),
      getScripts(id).catch(() => ({ data: [] })),
      getOtt(id).catch(() => ({ data: [] })),
      getCollaborations(id).catch(() => ({ data: [] })),
    ]).then(([movieRes, commRes, scrRes, ottRes, collabRes]) => {
      setMovie(movieRes.data);
      setComments(commRes.data);
      setScripts(scrRes.data);
      setOtt(ottRes.data);
      setCollabs(collabRes.data);
    }).finally(() => setLoading(false));
    
    if (isLoggedIn) getFavorites().then(r => setIsFav(r.data.includes(Number(id)))).catch(() => {});
  }, [id, isLoggedIn]);

  const handleFavorite = () => {
    if (!isLoggedIn) return alert('Please login to add favorites');
    toggleFavorite(Number(id)).then(() => setIsFav(!isFav));
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !isLoggedIn) return;
    addComment({ movieId: Number(id), text: commentText }).then(r => {
      setComments([r.data, ...comments]);
      setCommentText('');
    });
  };

  if (loading) return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin" />
    </div>
  );

  if (!movie) return <div className="min-h-screen pt-24 text-center text-gray-500">Movie not found</div>;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <FiBookOpen /> },
    { id: 'cast', label: 'Cast & Crew', icon: <FiUsers /> },
    { id: 'ott', label: 'Where to Watch', icon: <FiMonitor /> },
    { id: 'scripts', label: 'Scripts', icon: <FiBookOpen /> },
    { id: 'comments', label: `Comments (${comments.length})`, icon: <FiSend /> },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Backdrop */}
      <div className="relative h-[70vh] overflow-hidden">
        <img src={movie.backdropUrl || movie.posterUrl} alt={movie.title}
          className="w-full h-full object-cover" onError={(e) => e.target.style.display='none'} />
        <div className="absolute inset-0" style={{background:'linear-gradient(to top, #0a0a0f 0%, rgba(10,10,15,0.7) 40%, rgba(10,10,15,0.3) 100%)'}} />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-6 items-end sm:items-end">
            <img src={movie.posterUrl} alt={movie.title}
              className="w-40 sm:w-52 rounded-2xl shadow-2xl border border-white/10 hidden sm:block animate-slideUp"
              onError={(e) => e.target.style.display='none'} />
            <div className="flex-1 animate-slideUp" style={{animationDelay:'0.1s'}}>
              <div className="flex flex-wrap gap-2 mb-3">
                {movie.genre?.split(',').map((g, i) => <span key={i} className="badge badge-purple">{g.trim()}</span>)}
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white mb-2">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-4">
                {movie.releaseDate && <span>{new Date(movie.releaseDate).getFullYear()}</span>}
                {movie.language && <span>{movie.language}</span>}
                {movie.director && <span>Dir: {movie.director}</span>}
                {movie.rating > 0 && <span className="flex items-center gap-1"><FiStar className="text-yellow-500" /> {movie.rating}/10</span>}
              </div>
              <div className="flex flex-wrap gap-3">
                {movie.trailerUrl && (
                  <a href={movie.trailerUrl.replace('embed/', 'watch?v=')} target="_blank" rel="noreferrer"
                    className="neon-btn"><FiPlay /> Watch Trailer</a>
                )}
                <button onClick={handleFavorite}
                  className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all border ${isFav ? 'bg-pink-500/20 border-pink-500/50 text-pink-400' : 'bg-white/5 border-white/10 text-gray-300 hover:border-pink-500/50'}`}>
                  <FiHeart className={isFav ? 'fill-current' : ''} /> {isFav ? 'Favorited' : 'Favorite'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                tab === t.id ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
              }`}>
              {t.icon}{t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fadeIn pb-16">
          {tab === 'overview' && (
            <div className="glass-card p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Synopsis</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{movie.description || 'No synopsis available.'}</p>
            </div>
          )}

          {tab === 'cast' && (
            <div className="glass-card p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-4">Cast</h3>
              <div className="flex flex-wrap gap-3 mb-6">
                {movie.castInfo?.split(',').map((c, i) => (
                  <span key={i} className="badge badge-purple">{c.trim()}</span>
                ))}
              </div>
              {movie.crewInfo && <>
                <h3 className="text-xl font-semibold text-white mb-4 mt-6">Crew</h3>
                <p className="text-gray-400">{movie.crewInfo}</p>
              </>}
              {collabs.length > 0 && <>
                <h3 className="text-xl font-semibold text-white mb-4 mt-8">Collaborations</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {collabs.map(c => (
                    <div key={c.id} className="glass-card p-4 text-center">
                      <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>
                        {c.coActorName?.charAt(0)}
                      </div>
                      <h4 className="font-semibold text-white text-sm">{c.coActorName}</h4>
                      <span className="badge badge-blue text-xs mt-1">{c.roleType}</span>
                    </div>
                  ))}
                </div>
              </>}
            </div>
          )}

          {tab === 'ott' && (
            <div className="glass-card p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2"><FiMonitor className="text-cyan-400" /> Where to Watch</h3>
              {ott.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ott.map((o, i) => (
                    <div key={i} className="glass-card p-5 flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-white">{o.platform}</h4>
                        <span className={`badge ${o.subscriptionType === 'Free' ? 'badge-green' : 'badge-purple'} text-xs mt-1`}>
                          {o.subscriptionType}
                        </span>
                      </div>
                      {o.watchLink && (
                        <a href={o.watchLink} target="_blank" rel="noreferrer" className="neon-btn text-sm py-2 px-4">
                          Watch Now <FiExternalLink />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-500">No streaming information available yet.</p>}
            </div>
          )}

          {tab === 'scripts' && (
            <div className="space-y-4">
              {scripts.length > 0 ? scripts.map(s => (
                <div key={s.id} className="glass-card p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {s.isHighlighted && <span className="badge badge-pink">⭐ Highlighted</span>}
                    <h4 className="font-semibold text-white">{s.sceneName || 'Scene'}</h4>
                  </div>
                  {s.content && <p className="text-gray-400 mb-4 leading-relaxed italic">"{s.content}"</p>}
                  {s.famousDialogues && (
                    <div>
                      <h5 className="text-sm font-semibold text-purple-400 mb-2">Famous Dialogues:</h5>
                      <div className="flex flex-wrap gap-2">
                        {s.famousDialogues.split('|').map((d, i) => (
                          <span key={i} className="badge badge-purple text-xs">{d.trim()}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )) : <p className="text-gray-500 glass-card p-6">No scripts available for this movie.</p>}
            </div>
          )}

          {tab === 'comments' && (
            <div>
              {isLoggedIn && (
                <form onSubmit={handleComment} className="glass-card p-4 flex gap-3 mb-6">
                  <input type="text" value={commentText} onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Share your thoughts..." className="glass-input flex-1" />
                  <button type="submit" className="neon-btn"><FiSend /></button>
                </form>
              )}
              <div className="space-y-3">
                {comments.map(c => (
                  <div key={c.id} className="glass-card p-4 animate-fadeIn">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{background:'linear-gradient(135deg,#a855f7,#00d4ff)'}}>
                        {c.userName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-white">{c.userName}</span>
                        <span className="text-xs text-gray-600 ml-2">{new Date(c.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm ml-11">{c.text}</p>
                  </div>
                ))}
                {comments.length === 0 && <p className="text-gray-500 text-center py-8">No comments yet. Be the first!</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
