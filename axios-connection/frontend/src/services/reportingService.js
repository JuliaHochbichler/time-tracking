import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/overview'

export const getSpentTime = () => axios.post(`${API_BASE}`);