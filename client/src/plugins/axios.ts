import axios from 'axios';
import notify from '@/plugins/notify';
import { useAuthStore } from '@/modules/auth/stores/authStore';
import { UNAUTHORIZED, PAGE_EXPIRED, API_URL } from '@/data/constants';

axios.defaults.baseURL = API_URL;
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
axios.defaults.headers.post['Content-Type'] = 'application/json';
axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;

axios.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  response => {
    const message = response.data?.message;

    if (message) {
      notify.info(message);
    }

    return response.data;
  },
  error => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message ? error.response.data.message : ' Ошибка запроса';
    const authStore = useAuthStore();
    notify.error(`${message}`);

    if (status === UNAUTHORIZED || status === PAGE_EXPIRED) {
      authStore.clearStorageAuthData();
    }

    throw error;
  },
);

export default axios;
