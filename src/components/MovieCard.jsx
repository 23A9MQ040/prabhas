import { Link } from 'react-router-dom';

export default function MovieCard({ movie, index = 0 }) {
  return (
    <Link to={`/movies/${movie.id}`}
      className="glass-card group overflow-hidden flex-shrink-0 cursor-pointer"
      style={{ width: '220px', animationDelay: `${index * 0.1}s` }}>
      <div className="relative overflow-hidden" style={{ height: '320px' }}>
        <img
          src={movie.posterUrl || 'https://via.placeholder.com/220x320/1a1a25/a855f7?text=No+Poster'}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/220x320/1a1a25/a855f7?text=No+Poster'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {movie.rating > 0 && (
          <div className="absolute top-3 right-3 badge badge-purple flex items-center gap-1">
            <span className="star">★</span> {movie.rating}
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-xs text-gray-300 line-clamp-2">{movie.description?.substring(0, 80)}...</p>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm text-white truncate">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-500">{movie.releaseDate?.substring(0, 4)}</span>
          <span className="text-xs text-purple-400">{movie.language}</span>
        </div>
      </div>
    </Link>
  );
}
