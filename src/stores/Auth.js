import { defineStore } from 'pinia';
import { axiosInstance } from '@/plugins/axios';
import { handleError } from '@/helpers/errorHelpers';
import router from '@/router';
import Cookies from 'js-cookie'; // ✅ gunakan huruf besar sesuai library

// Gunakan nama yang konsisten: useAuthStore
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false,
    error: null,
    success: null,
  }),

  getters: {
    token: () => Cookies.get('token'), // ✅ gunakan Cookies
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    async login(credentials) {
      this.loading = true;
      this.error = null;

      try {
        const response = await axiosInstance.post('/login', credentials);
        const token = response.data.data.token;

        Cookies.set('token', token);
        this.user = response.data.data.user;
        this.success = response.data.message;

        // Redirect sesuai role user
        if (this.user.role === 'admin') {
          router.push({ name: 'admin.dashboard' });
        } else {
          router.push({ name: 'app.dashboard' });
        }
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async register(credentials) {
      this.loading = true;
      this.error = null;

      try {
        const response = await axiosInstance.post('/register', credentials);
        const token = response.data.data.token;

        Cookies.set('token', token);
        this.user = response.data.data.user;
        this.success = response.data.message;

        if (this.user.role === 'admin') {
          router.push({ name: 'admin.dashboard' });
        } else {
          router.push({ name: 'app.dashboard' });
        }
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      this.loading = true;
      this.error = null;

      try {
        await axiosInstance.post('/logout');
        Cookies.remove('token');
        this.user = null;
        this.success = 'Logout berhasil';

        router.push({ name: 'login' });
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async checkAuth() {
      this.loading = true;
      try {
        const token = Cookies.get('token');
        if (!token) {
          throw new Error('Token tidak ditemukan');
        }

        const response = await axiosInstance.get('/me');
        this.user = response.data.data;
      } catch (error) {
        this.user = null;
        this.error = handleError(error);
        Cookies.remove('token');
        router.push({ name: 'login' });
      } finally {
        this.loading = false;
      }
    },
  },
});
