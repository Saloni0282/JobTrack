
import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

export const getApplications = () =>
    api.get("/applications");

export const createApplication = (data) =>
    api.post("/applications", data);

export const updateApplication = (id, data) =>
    api.put(`/applications/${id}`, data);

export const deleteApplication = (id) =>
    api.delete(`/applications/${id}`);

export default api;
