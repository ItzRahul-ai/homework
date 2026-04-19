import api from './axiosInstance';

export const loginUser = (data) => api.post('/auth/login', data);
export const signupUser = (data) => api.post('/auth/signup', data);
export const verifyOtp = (data) => api.post('/auth/verify-otp', data);
export const resendOtp = (data) => api.post('/auth/resend-otp', data);
export const getProfile = () => api.get('/auth/profile');
export const logoutUser = () => api.post('/auth/logout');
