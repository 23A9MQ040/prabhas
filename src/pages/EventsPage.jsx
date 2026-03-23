import { useState, useEffect } from 'react';
import { getEvents } from '../services/api';
import { FiMapPin, FiCalendar, FiExternalLink } from 'react-icons/fi';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEvents().then(r => setEvents(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold neon-text mb-2">Events</h1>
        <p className="text-gray-500 mb-8">Fan meets, premieres & celebrations</p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{[...Array(2)].map((_,i) => <div key={i} className="skeleton h-52" />)}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((e, i) => (
              <div key={e.id} className="glass-card overflow-hidden animate-slideUp" style={{animationDelay:`${i*0.1}s`}}>
                <div className="h-3" style={{background:'linear-gradient(90deg,#a855f7,#00d4ff)'}} />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    {e.eventType && <span className="badge badge-purple">{e.eventType}</span>}
                    {e.eventDate && <span className="text-xs text-gray-500 flex items-center gap-1"><FiCalendar /> {new Date(e.eventDate).toLocaleDateString()}</span>}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{e.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{e.description}</p>
                  {e.location && (
                    <div className="flex items-center gap-2">
                      <FiMapPin className="text-purple-400 flex-shrink-0" />
                      <span className="text-sm text-gray-400">{e.location}</span>
                      {e.latitude && e.longitude && (
                        <a href={`https://www.google.com/maps?q=${e.latitude},${e.longitude}`} target="_blank" rel="noreferrer"
                          className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 ml-auto">
                          Map <FiExternalLink />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && events.length === 0 && (
          <div className="text-center py-20"><div className="text-6xl mb-4">📍</div><p className="text-gray-500">No events available</p></div>
        )}
      </div>
    </div>
  );
}
