import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getTasks = () => axios.get(`${BASE_URL}/tasks`);
export const createTask = (task: any) => axios.put(`${BASE_URL}/tasks`, task);
export const deleteTask = (id: string) => axios.delete(`${BASE_URL}/tasks/${id}`);
export const executeTask = (id: string) => axios.put(`${BASE_URL}/tasks/${id}/execute`);
export const searchTasks = (name: string) => axios.get(`${BASE_URL}/tasks/search?name=${name}`);
