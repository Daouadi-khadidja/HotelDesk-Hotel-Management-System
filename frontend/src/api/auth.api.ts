import api from "./axios.js";

export const AuthAPI = {
  // -------- LOGIN --------
  login: async (email, mot_de_passe) => {
    const res = await api.post('/auth/login', { email, mot_de_passe });
    return res.data;
  },

  // RENAME THIS to registerClient to match your AuthContext.jsx
  registerClient: async (data) => {
    // Note: data contains { name, email, password } from your Register form
    const res = await api.post('/auth/signup/client', data);
    return res.data;
  },

  createAdmin: async (data) => {
    const res = await api.post('/auth/create/admin', data);
    return res.data;
  },

  createEmployee: async (data) => {
    const res = await api.post('/auth/create/employee', data);
    return res.data;
  },
};