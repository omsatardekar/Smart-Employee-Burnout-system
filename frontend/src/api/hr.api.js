import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
});

export const createUser = async (data) => {
  return axios.post(`${API}/api/hr/create-user`, data, authHeader());
};

export const getUsers = async () => {
  return axios.get(`${API}/api/hr/users`, authHeader());
};

export const assignManager = async (data) => {
  return axios.patch(
    `${API}/api/hr/assign-manager`,
    data,
    authHeader()
  );
};

export const updateDepartment = (data) => {
  return axios.patch(
    `${API}/api/hr/update-department`,
    data,
    authHeader()
  );
};


