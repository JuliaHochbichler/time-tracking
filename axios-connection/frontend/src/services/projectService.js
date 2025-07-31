import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/overview';

export const getAllProjects = () => axios.get(`${API_BASE}/projects`);

export const addProject = (projectData) => axios.post(`${API_BASE}/projects`, projectData);

export const updateProject = (projectId, projectData) => {
    return axios.patch(`${API_BASE}/projects/${projectId}`, projectData)
}

export const deleteProject = (projectId) =>{
    return axios.delete(`${API_BASE}/projects/${projectId}`)
}

export const completeProject = (projectId, completed) =>{
    return axios.patch(`${API_BASE}/projects/${projectId}`, {completed})
}
