import api from "../lib/axios";

// GET - Fetch all resources
export const getResources = async () => {
    const response = await api.get("/api/resources");
    return response.data;
};

// GET - Fetch resource by ID
export const getResourceById = async (id) => {
    const response = await api.get(`/api/resources/${id}`);
    return response.data;
};

// POST - Create a new resource
export const createResource = async (resource) => {
    const response = await api.post("/api/resources", resource);
    return response.data;
};

// PUT - Update resource
export const updateResource = async (id, resource) => {
    const response = await api.put(`/api/resources/${id}`, resource);
    return response.data;
};

// DELETE - Delete resource
export const deleteResource = async (id) => {
    const response = await api.delete(`/api/resources/${id}`);
    return response.data;
};