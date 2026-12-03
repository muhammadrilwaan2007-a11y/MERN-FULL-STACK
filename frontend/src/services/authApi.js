import api from "../lib/axios";

export const registerUser = async (formData) => {
    const response = await api.post(
        "/api/auth/register",
        formData
    );

    return response.data;
};

export const loginUser = async (userData) => {
    const response = await api.post(
        "/api/auth/login",
        userData
    );

    return response.data;
};

export const getProfile = async () => {
    const response = await api.get("/api/auth/profile");

    return response.data;
};