
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/movies'

export const getAllMovies = async () => {
    try {
        const response = await axios.get(API_URL)
        return response.data.data
    } catch (error) {
        console.log('Error fetching movies:', error)
        throw error
    }
}

export const getMovieById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`)
        return response.data.data
    } catch (error) {
        console.log('Error fetching movie:', error)
        throw error
    }
}
