import { useAuthStore } from '@/modules/auth/stores/authStore';
import type { RouteLocationNormalized } from 'vue-router';

let authStore: ReturnType<typeof useAuthStore> | null = null;

export const authMiddleware = async (to: RouteLocationNormalized) => {
  const notAuthPages = ['/login'];

  if (!authStore) {
    authStore = useAuthStore();
  }

  if (!authStore.isAuthenticated && !notAuthPages.includes(to.path)) {
    return '/login';
  } else if (authStore.isAuthenticated && notAuthPages.includes(to.path)) {
    return '/';
  } else {
    return null;
  }
};
