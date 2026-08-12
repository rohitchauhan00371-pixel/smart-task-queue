import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

const taskApi = {
  getQueue: () => {
    return axios.get(`${API_URL}/queue`);
  },

  createTask: (data) => {
    return axios.post(API_URL, data);
  },

  deleteTask: (id) => {
    return axios.delete(`${API_URL}/${id}`);
  },

  updateTask: (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
  },
};

export const getQueue = taskApi.getQueue;
export const createTask = taskApi.createTask;
export const deleteTask = taskApi.deleteTask;
export const updateTask = taskApi.updateTask;

export default taskApi;