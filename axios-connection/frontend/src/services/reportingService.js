import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const getSpentTime = () => axios.post(`${API_BASE}/overview`);

export const getProjectNames = () => axios.get(`${API_BASE}/reports`);

export const getProjectHours = (start, end) => axios.get(`${API_BASE}/reports/hours`, { params: { start, end } });

export const getProjectTaskHours = (projectId, start, end) =>
  axios.get(`${API_BASE}/reports/task-hours`, {
    params: { projectId, start, end }
  });
  
export const exportTasksCsv = (start, end) =>
  axios.get(`${API_BASE}/reports/tasks-csv`, {
    params: { start, end },
    responseType: 'blob' // wichtig für Download
  });
