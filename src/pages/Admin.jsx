import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { createMovie, getMovies, deleteMovie, createNews, createEvent, addGuestAppearance } from '../services/api';
import { FiFilm, FiPlus, FiTrash2, FiBookOpen, FiCalendar, FiStar, FiShield } from 'react-icons/fi';

export default function Admin() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState('movies');
  const [movies, setMovies] = useState([]);
  const [msg, setMsg] = useState('');
  const [movieForm, setMovieForm] = useState({ title:'', releaseDate:'', rating:'', description:'', genre:'', language:'Telugu', director:'', posterUrl:'', trailerUrl:'' });
  const [newsForm, setNewsForm] = useState({ title:'', content:'', category:'' });
  const [eventForm, setEventForm] = useState({ name:'', description:'', location:'', eventDate:'', eventType:'' });
  const [cameoForm, setCameoForm] = useState({ movieName:'', mainHero:'', appearanceType:'CAMEO', description:'', year:'' });

  useEffect(() => { getMovies().then(r => setMovies(r.data)); }, []);

  if (!isAdmin) return <div className="min-h-screen pt-24 text-center"><div className="text-6xl mb-4">🔒</div><p className="text-gray-500">Admin access required</p></div>;

  const showMsg = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const handleAddMovie = (e) => { e.preventDefault(); createMovie(movieForm).then(r => { setMovies([...movies, r.data]); setMovieForm({title:'',releaseDate:'',rating:'',description:'',genre:'',language:'Telugu',director:'',posterUrl:'',trailerUrl:''}); showMsg('Movie added!'); }); };
  const handleDeleteMovie = (id) => { deleteMovie(id).then(() => { setMovies(movies.filter(m => m.id !== id)); showMsg('Movie deleted!'); }); };
  const handleAddNews = (e) => { e.preventDefault(); createNews(newsForm).then(() => { setNewsForm({title:'',content:'',category:''}); showMsg('News posted!'); }); };
  const handleAddEvent = (e) => { e.preventDefault(); createEvent(eventForm).then(() => { setEventForm({name:'',description:'',location:'',eventDate:'',eventType:''}); showMsg('Event created!'); }); };
  const handleAddCameo = (e) => { e.preventDefault(); addGuestAppearance(cameoForm).then(() => { setCameoForm({movieName:'',mainHero:'',appearanceType:'CAMEO',description:'',year:''}); showMsg('Cameo added!'); }); };

  const tabs = [
    { id:'movies', label:'Movies', icon:<FiFilm/> },
    { id:'news', label:'News', icon:<FiBookOpen/> },
    { id:'events', label:'Events', icon:<FiCalendar/> },
    { id:'cameos', label:'Cameos', icon:<FiStar/> },
  ];

  const inputClass = "glass-input mb-3";

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-8"><FiShield className="text-purple-400 text-2xl" /><h1 className="text-3xl font-bold neon-text">Admin Panel</h1></div>
        {msg && <div className="mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm animate-fadeIn">{msg}</div>}
        <div className="flex gap-2 mb-6 overflow-x-auto">{tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' : 'text-gray-500 hover:text-white bg-white/5'}`}>{t.icon}{t.label}</button>
        ))}</div>

        {tab === 'movies' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><FiPlus /> Add Movie</h3>
              <form onSubmit={handleAddMovie}>
                <input className={inputClass} placeholder="Title" value={movieForm.title} onChange={e => setMovieForm({...movieForm,title:e.target.value})} required />
                <input className={inputClass} type="date" value={movieForm.releaseDate} onChange={e => setMovieForm({...movieForm,releaseDate:e.target.value})} />
                <input className={inputClass} type="number" step="0.1" placeholder="Rating" value={movieForm.rating} onChange={e => setMovieForm({...movieForm,rating:e.target.value})} />
                <input className={inputClass} placeholder="Genre" value={movieForm.genre} onChange={e => setMovieForm({...movieForm,genre:e.target.value})} />
                <input className={inputClass} placeholder="Director" value={movieForm.director} onChange={e => setMovieForm({...movieForm,director:e.target.value})} />
                <input className={inputClass} placeholder="Poster URL" value={movieForm.posterUrl} onChange={e => setMovieForm({...movieForm,posterUrl:e.target.value})} />
                <input className={inputClass} placeholder="Trailer URL" value={movieForm.trailerUrl} onChange={e => setMovieForm({...movieForm,trailerUrl:e.target.value})} />
                <textarea className={inputClass} placeholder="Description" rows={3} value={movieForm.description} onChange={e => setMovieForm({...movieForm,description:e.target.value})} style={{resize:'vertical'}} />
                <button type="submit" className="neon-btn w-full justify-center"><FiPlus /> Add Movie</button>
              </form>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Movies ({movies.length})</h3>
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">{movies.map(m => (
                <div key={m.id} className="glass-card p-3 flex items-center justify-between">
                  <div><span className="text-sm font-medium text-white">{m.title}</span><span className="text-xs text-gray-500 ml-2">{m.releaseDate?.substring(0,4)}</span></div>
                  <button onClick={() => handleDeleteMovie(m.id)} className="p-2 text-gray-500 hover:text-red-400 transition-colors"><FiTrash2 /></button>
                </div>
              ))}</div>
            </div>
          </div>
        )}

        {tab === 'news' && (
          <div className="glass-card p-6 max-w-xl">
            <h3 className="font-semibold text-white mb-4">Post News</h3>
            <form onSubmit={handleAddNews}>
              <input className={inputClass} placeholder="Title" value={newsForm.title} onChange={e => setNewsForm({...newsForm,title:e.target.value})} required />
              <input className={inputClass} placeholder="Category" value={newsForm.category} onChange={e => setNewsForm({...newsForm,category:e.target.value})} />
              <textarea className={inputClass} placeholder="Content" rows={5} value={newsForm.content} onChange={e => setNewsForm({...newsForm,content:e.target.value})} required style={{resize:'vertical'}} />
              <button type="submit" className="neon-btn w-full justify-center"><FiPlus /> Post News</button>
            </form>
          </div>
        )}

        {tab === 'events' && (
          <div className="glass-card p-6 max-w-xl">
            <h3 className="font-semibold text-white mb-4">Create Event</h3>
            <form onSubmit={handleAddEvent}>
              <input className={inputClass} placeholder="Event Name" value={eventForm.name} onChange={e => setEventForm({...eventForm,name:e.target.value})} required />
              <input className={inputClass} placeholder="Location" value={eventForm.location} onChange={e => setEventForm({...eventForm,location:e.target.value})} />
              <input className={inputClass} type="date" value={eventForm.eventDate} onChange={e => setEventForm({...eventForm,eventDate:e.target.value})} />
              <input className={inputClass} placeholder="Event Type" value={eventForm.eventType} onChange={e => setEventForm({...eventForm,eventType:e.target.value})} />
              <textarea className={inputClass} placeholder="Description" rows={3} value={eventForm.description} onChange={e => setEventForm({...eventForm,description:e.target.value})} style={{resize:'vertical'}} />
              <button type="submit" className="neon-btn w-full justify-center"><FiPlus /> Create Event</button>
            </form>
          </div>
        )}

        {tab === 'cameos' && (
          <div className="glass-card p-6 max-w-xl">
            <h3 className="font-semibold text-white mb-4">Add Guest Appearance</h3>
            <form onSubmit={handleAddCameo}>
              <input className={inputClass} placeholder="Movie Name" value={cameoForm.movieName} onChange={e => setCameoForm({...cameoForm,movieName:e.target.value})} required />
              <input className={inputClass} placeholder="Main Hero" value={cameoForm.mainHero} onChange={e => setCameoForm({...cameoForm,mainHero:e.target.value})} />
              <select className={inputClass} value={cameoForm.appearanceType} onChange={e => setCameoForm({...cameoForm,appearanceType:e.target.value})}>
                <option value="CAMEO">Cameo</option><option value="GUEST">Guest</option><option value="SPECIAL">Special</option>
              </select>
              <input className={inputClass} type="number" placeholder="Year" value={cameoForm.year} onChange={e => setCameoForm({...cameoForm,year:e.target.value})} />
              <textarea className={inputClass} placeholder="Description" rows={3} value={cameoForm.description} onChange={e => setCameoForm({...cameoForm,description:e.target.value})} style={{resize:'vertical'}} />
              <button type="submit" className="neon-btn w-full justify-center"><FiPlus /> Add Appearance</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
