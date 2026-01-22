import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const recipeAPI = {
    getRecipes: async (params = {}) => {
        const response = await api.get('/api/recipes', { params });
        return response.data;
    },

    searchRecipes: async (filters = {}) => {
        const response = await api.get('/api/recipes/search', { params: filters });
        return response.data;
    },
};

export default api;
