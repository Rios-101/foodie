import axios from "./axios";

export const signUp = async (data: { username: string; email: string; password_confirmation: string; password: string }) =>
    axios.post(`/api/general/register`, data);

export const verifyOtp = async (data: { email: string; otp: string; }) =>
    axios.post(`/api/general/verify-otp`, data);

export const resetOtp = async (data: { email: string }) =>
    axios.post(`/api/general/resend-otp`, data);

export const login = async (data: { email: string; password: string; }) =>
    axios.post(`/api/general/login`, data);

