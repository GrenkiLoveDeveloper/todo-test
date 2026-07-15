import axios from '@/plugins/axios';
import type { ILoginResponse, IMeResponse } from '../types/auth';

/**
 * Авторизация по email/паролю
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<ILoginResponse>}
 */
export const login = async (email: string, password: string): Promise<ILoginResponse> => {
  await axios.get('/sanctum/csrf-cookie');
  return await axios.post('/api/auth/login', {
    email,
    password,
  });
};

/**
 * Текущий авторизованный пользователь
 *
 * @returns {Promise<IMeResponse>}
 */
export const me = async (): Promise<IMeResponse> => {
  return await axios.get('/api/user');
};

export const clearSession = async (): Promise<void> => {
  await axios.get('/sanctum/csrf-cookie');
  return await axios.post('/api/auth/clear-session');
};

export const logout = async (): Promise<void> => {
  await axios.post('/api/auth/logout');
};
