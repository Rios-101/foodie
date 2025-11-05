import axios from "axios";
import { store } from "../store";
import { clearAuth } from "../store/Slice/authSlice";


const API_URL = process.env.EXPO_PUBLIC_API_URL; // or hardcode temporarily

// ✅ set default base URL
axios.defaults.baseURL = API_URL;

// ✅ request interceptor
axios.interceptors.request.use(config => {
    const token = store.getState().auth.accessToken;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ✅ response interceptor
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            store.dispatch(clearAuth()); // clear Redux auth state
        }
        return Promise.reject(error);
    }
);

export default axios; // re-export so you always import this configured axios
