import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const getSpentTime = () => axios.post(`${API_BASE}/overview`);

export const getProjectNames = () => axios.get(`${API_BASE}/reports`);