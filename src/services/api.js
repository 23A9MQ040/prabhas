import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(err);
  }
);

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Movies
export const getMovies = () => API.get('/movies');
export const getMovie = (id) => API.get(`/movies/${id}`);
export const searchMovies = (q) => API.get(`/movies/search?q=${q}`);
export const createMovie = (data) => API.post('/movies', data);
export const deleteMovie = (id) => API.delete(`/movies/${id}`);

// Scripts
export const getScripts = (movieId) => API.get(`/scripts/${movieId}`);
export const getHighlightedScripts = () => API.get('/scripts/highlighted');

// OTT
export const getOtt = (movieId) => API.get(`/ott/${movieId}`);

// Comments
export const getComments = (movieId) => API.get(`/comments/${movieId}`);
export const addComment = (data) => API.post('/comments', data);

// Favorites
export const toggleFavorite = (movieId) => API.post('/favorites', { movieId });
export const getFavorites = () => API.get('/favorites');

// Guest Appearances
export const getGuestAppearances = () => API.get('/guest-appearances');
export const addGuestAppearance = (data) => API.post('/guest-appearances', data);

// Collaborations
export const getCollaborations = (movieId) => API.get(`/collaborations/${movieId}`);
export const searchCollaborationsByActor = (name) => API.get(`/collaborations/actor?name=${name}`);

// News
export const getNews = () => API.get('/news');
export const createNews = (data) => API.post('/news', data);
export const deleteNews = (id) => API.delete(`/news/${id}`);

// Events
export const getEvents = () => API.get('/events');
export const createEvent = (data) => API.post('/events', data);

// Ads
export const getAds = () => API.get('/ads');
export const getAdsByPosition = (position) => API.get(`/ads/position/${position}`);
export const recordAdClick = (id) => API.post(`/ads/${id}/click`);
export const recordAdView = (id) => API.post(`/ads/${id}/view`);

// Media
export const getMedia = () => API.get('/media');
export const getMediaByType = (type) => API.get(`/media/type/${type}`);

// Fan Posts
export const getFanPosts = () => API.get('/fan-posts');
export const createFanPost = (data) => API.post('/fan-posts', data);

export default API;
