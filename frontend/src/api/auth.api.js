import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export const login = async (data) => {
  const res = await axios.post(`${API}/api/auth/login`, data);
  localStorage.setItem('token', res.data.data.token);
  localStorage.setItem('user', JSON.stringify(res.data.data.user));
  return res.data.data.user;
};
