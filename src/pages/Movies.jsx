import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getMovies, searchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import { FiSearch, FiFilter } from 'react-icons/fi';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) { setSearch(q); searchMovies(q).then(r => { setMovies(r.data); setFiltered(r.data); }).finally(() => setLoading(false)); }
    else { getMovies().then(r => { setMovies(r.data); setFiltered(r.data); }).finally(() => setLoading(false)); }
  }, [searchParams]);

  useEffect(() => {
    let result = movies;
    if (search) result = result.filter(m => m.title.toLowerCase().includes(search.toLowerCase()));
    if (genre) result = result.filter(m => m.genre?.toLowerCase().includes(genre.toLowerCase()));
    setFiltered(result);
  }, [search, genre, movies]);

  const genres = [...new Set(movies.flatMap(m => m.genre?.split(',').map(g => g.trim()) || []))];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">Filmography</h1>
          <p className="text-gray-500">Complete collection of Prabhas movies</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies..." className="glass-input pl-10" />
          </div>
          <div className="relative">
            <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <select value={genre} onChange={(e) => setGenre(e.target.value)}
              className="glass-input pl-10 pr-8 appearance-none cursor-pointer" style={{minWidth:'180px'}}>
              <option value="">All Genres</option>
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 text-sm text-gray-500">{filtered.length} movies found</div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => <div key={i} className="skeleton" style={{height:'380px'}} />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((movie, i) => (
              <div key={movie.id} className="animate-slideUp" style={{animationDelay:`${i*0.05}s`}}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎬</div>
            <p className="text-gray-500">No movies found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
