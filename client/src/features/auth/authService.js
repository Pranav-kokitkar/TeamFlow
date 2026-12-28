import api from "../../services/api";

const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

const getUserData = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};

export { registerUser, loginUser, getUserData };
