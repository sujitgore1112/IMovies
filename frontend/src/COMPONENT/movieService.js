import api from './api'

export const getAllMovies = async () => (await api.get('/movies')).data.data
export const getMovieById = async (id) => (await api.get(`/movies/${id}`)).data.data
export const createMovie = async (data) => (await api.post('/movies', data)).data.data
export const updateMovie = async (id, data) => (await api.put(`/movies/${id}`, data)).data.data
export const deleteMovie = async (id) => (await api.delete(`/movies/${id}`)).data

export const getWatchlist = async () => (await api.get('/watchlist')).data.data
export const toggleWatchlist = async (id) => (await api.post(`/watchlist/${id}`)).data

export const getReviews = async (id) => (await api.get(`/movies/${id}/reviews`)).data
export const addReview = async (id, data) => (await api.post(`/movies/${id}/reviews`, data)).data
export const deleteReview = async (id) => (await api.delete(`/reviews/${id}`)).data