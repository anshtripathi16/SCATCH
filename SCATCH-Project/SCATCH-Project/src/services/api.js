// API Service handling connection to Node/Express backend
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const fetchApi = async (endpoint, options = {}) => {
  const token = localStorage.getItem("scatch_token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch (networkError) {
    throw new Error(
      "Unable to reach the SCATCH server. Please make sure the backend is running."
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(data.message || "Request failed. Please try again.");
  }

  return data;
};
