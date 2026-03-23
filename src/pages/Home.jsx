import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMovies, getNews, getGuestAppearances } from '../services/api';
import MovieCard from '../components/MovieCard';
import { FiPlay, FiArrowRight, FiTrendingUp, FiStar, FiFilm } from 'react-icons/fi';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMovies(), getNews()]).then(([moviesRes, newsRes]) => {
      setMovies(moviesRes.data);
      setNews(newsRes.data.slice(0, 3));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const topRated = [...movies].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 6);
  const latest = [...movies].sort((a, b) => new Date(b.releaseDate || 0) - new Date(a.releaseDate || 0)).slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at 50% 30%, rgba(168,85,247,0.15) 0%, rgba(0,212,255,0.05) 40%, rgba(10,10,15,1) 70%)'}} />
        <div className="absolute inset-0" style={{background:'radial-gradient(circle at 80% 80%, rgba(0,212,255,0.08) 0%, transparent 50%)'}} />
        
        {/* Floating orbs */}
        <div className="absolute w-72 h-72 rounded-full animate-float opacity-20" style={{background:'radial-gradient(circle,#a855f7,transparent)',top:'15%',left:'10%'}} />
        <div className="absolute w-96 h-96 rounded-full animate-float opacity-10" style={{background:'radial-gradient(circle,#00d4ff,transparent)',bottom:'10%',right:'5%',animationDelay:'1.5s'}} />

        <div className="relative z-10 text-center px-4 max-w-4xl animate-slideUp">
          <div className="inline-flex items-center gap-2 badge badge-purple mb-6 text-sm">
            <FiStar className="text-purple-400" /> #1 Fan Platform
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="neon-text">REBEL STAR</span><br />
            <span className="text-white">PRABHAS</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            The ultimate fan platform — explore filmography, scripts, OTT availability, cameos, news & connect with millions of fans worldwide.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/movies" className="neon-btn text-lg px-8 py-3"><FiFilm /> Explore Movies</Link>
            <Link to="/gallery" className="px-8 py-3 rounded-xl text-lg font-semibold text-white border border-white/10 hover:border-purple-500/50 hover:bg-white/5 transition-all flex items-center gap-2">
              <FiPlay /> Watch Trailers
            </Link>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-12">
            {[{n: movies.length || '20+', l:'Movies'}, {n:'1000Cr+', l:'Box Office'}, {n:'50M+', l:'Fans'}].map((s,i) => (
              <div key={i} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold neon-text">{s.n}</div>
                <div className="text-xs text-gray-500 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 rounded-full bg-purple-500" />
          </div>
        </div>
      </section>

      {/* TOP RATED */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title flex items-center gap-2"><FiTrendingUp className="text-purple-400" /> <span className="neon-text">Top Rated</span></h2>
          <Link to="/movies" className="text-sm text-gray-500 hover:text-purple-400 flex items-center gap-1 transition-colors">View All <FiArrowRight /></Link>
        </div>
        {loading ? (
          <div className="movie-carousel">{[...Array(6)].map((_,i) => <div key={i} className="skeleton flex-shrink-0" style={{width:'220px',height:'380px'}} />)}</div>
        ) : (
          <div className="movie-carousel">{topRated.map((m,i) => <MovieCard key={m.id} movie={m} index={i} />)}</div>
        )}
      </section>

      {/* LATEST RELEASES */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title flex items-center gap-2"><FiFilm className="text-cyan-400" /> <span className="neon-text">Latest Releases</span></h2>
          <Link to="/movies" className="text-sm text-gray-500 hover:text-purple-400 flex items-center gap-1 transition-colors">View All <FiArrowRight /></Link>
        </div>
        {loading ? (
          <div className="movie-carousel">{[...Array(6)].map((_,i) => <div key={i} className="skeleton flex-shrink-0" style={{width:'220px',height:'380px'}} />)}</div>
        ) : (
          <div className="movie-carousel">{latest.map((m,i) => <MovieCard key={m.id} movie={m} index={i} />)}</div>
        )}
      </section>

      {/* NEWS SECTION */}
      {news.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="section-title neon-text">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((n, i) => (
              <div key={n.id} className="glass-card p-6 animate-slideUp" style={{animationDelay:`${i*0.15}s`}}>
                <span className="badge badge-blue text-xs mb-3 inline-block">{n.category || 'News'}</span>
                <h3 className="font-semibold text-white mb-2">{n.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-3">{n.content}</p>
                <Link to="/news" className="text-xs text-purple-400 hover:text-purple-300 mt-3 inline-flex items-center gap-1 transition-colors">
                  Read more <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute inset-0" style={{background:'radial-gradient(ellipse at center, rgba(168,85,247,0.1) 0%, transparent 70%)'}} />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Join the Fan Community</h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">Register now to comment on movies, save favorites, write fan posts, and stay updated with the latest Prabhas news.</p>
              <Link to="/login" className="neon-btn text-lg px-10 py-4">Get Started Free</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
