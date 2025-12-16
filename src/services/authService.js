import api from "./api";

export const login = async (credentials) => {
  const response = await api.post("/users/login", credentials);
  return response.data;
};

export const signup = async (userData) => {
  const response = await api.post("/users/signup", userData);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
