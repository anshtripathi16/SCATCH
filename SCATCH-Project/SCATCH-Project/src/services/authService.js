import { fetchApi } from "./api";

export const authService = {
  login: async (email, password) => {
    const data = await fetchApi("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (!data?.token || !data?.user) {
      throw new Error("Invalid response from server.");
    }
    return data;
  },

  register: async (name, email, password) => {
    const data = await fetchApi("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (!data?.token || !data?.user) {
      throw new Error("Invalid response from server.");
    }
    return data;
  },

  getMe: async () => {
    const data = await fetchApi("/auth/me");
    return data.user;
  },

  getUsers: async () => {
    return await fetchApi("/users");
  },
};
