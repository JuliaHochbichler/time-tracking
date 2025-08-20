import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/overview';

export const getAllTasks = () =>{
    return axios.get(`${API_BASE}/overview/tasks`);
};

export const addTask = (taskData) =>{
    return axios.post(`${API_BASE}/overview/tasks`, taskData)
}

export const updateTask = (taskId, taskData) => {
    return axios.patch(`${API_BASE}/overview/tasks/${taskId}`, taskData ) 
}

export const deleteTask = (taskId) => {
    return axios.delete(`${API_BASE}/overview/tasks/${taskId}`)
}

export const completeTask = (taskId, completed) => {
    return axios.patch(`${API_BASE}/overview/tasks/${taskId}`, {completed})
}