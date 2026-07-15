import { defineStore } from 'pinia';
import { computed, watch, reactive } from 'vue';
import router from '@/router';
import * as api from '@/modules/auth/api/auth.api';
import { ADMIN_ROLE } from '@/data/constants';
import type { IAuthState, IUser } from '@/modules/auth/types/auth';

export const useAuthStore = defineStore('auth', () => {
  const state = reactive<IAuthState>({
    userId: localStorage.getItem('userId') || null,
    name: localStorage.getItem('userName') || null,
    email: localStorage.getItem('userEmail') || null,
    role: Number(localStorage.getItem('userRole')) || null,
    error: {
      message: '',
      code: null,
    },
  });

  const isAuthenticated = computed<Readonly<boolean>>(() => !!state.userId && !state.error.code);

  const isAdmin = computed<Readonly<boolean>>(() => state.role === ADMIN_ROLE);

  /**
   * Очистка состояния и localStorage
   *
   * @returns {void}
   */
  const clearStorageAuthData = (): void => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    state.userId = null;
    state.name = null;
    state.email = null;
    state.role = null;
    state.error = {
      message: '',
      code: null,
    };
  };

  /**
   * Login
   *
   * @param email {string}
   * @param password {string}
   */
  const login = async (email: string, password: string) => {
    try {
      const { user } = await api.login(email, password);
      setUser(user);
      await router.push('/');
    } catch (error) {
      const code = (error as { response: { status: number } }).response?.status || 500;
      const message =
        (error as { response: { data: { message: string } } }).response?.data?.message || 'Неизвестная ошибка';
      clearStorageAuthData();
      state.error = { code, message };
    }
  };

  /**
   * Сохранение пользователя в состояние и localStorage
   *
   * @param user {IUser}
   */
  const setUser = (user: IUser) => {
    state.userId = user.id;
    state.name = user.name;
    state.email = user.email;
    state.role = user.role;
    localStorage.setItem('userId', user.id.toString());
    localStorage.setItem('userName', user.name);
    localStorage.setItem('userEmail', user.email);
    localStorage.setItem('userRole', user.role.toString());
    state.error = { code: null, message: '' };
  };

  /**
   * Актуализация пользователя с сервера (восстановление после перезагрузки страницы).
   * При невалидной сессии interceptor axios получит 401 и очистит состояние.
   */
  const fetchMe = async (): Promise<void> => {
    if (!state.userId) {
      return;
    }

    try {
      const { data } = await api.me();
      setUser(data);
    } catch {
      /* 401/419 обрабатывает interceptor axios */
    }
  };

  /**
   * Logout
   */
  const logout = async () => {
    await api.logout();
    clearStorageAuthData();
    await router.push({ name: 'login' });
  };

  /**
   * Переадресация на страницу авторизации, если пользователь не авторизован (работает при запросах).
   *
   * @returns {Promise<void>}
   */
  const handleUnauthorized = async (): Promise<void> => {
    if (!isAuthenticated.value) {
      await api.clearSession();
      await router.push({ name: 'login' });
    }
  };

  watch(() => isAuthenticated.value, handleUnauthorized);

  return {
    state,
    isAuthenticated,
    isAdmin,
    login,
    fetchMe,
    clearStorageAuthData,
    logout,
  };
});
