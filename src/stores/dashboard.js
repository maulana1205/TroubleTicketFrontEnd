// src/stores/dashboard.js
import { defineStore } from 'pinia';
import { axiosInstance } from '@/plugins/axios';
import { handleError } from '@/helpers/errorHelpers';

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    statistics: null,
    loading: false,
    error: null,
    success: null,
    chartLast7Days: [],
  }),

  actions: {
    async fetchStatistics() {
      this.loading = true;
      try {
        const response = await axiosInstance.get('/dashboard/statistics');
        this.statistics = response.data.data;
        this.chartLast7Days = response.data.chart_last_7_days; // ✅ fixed here
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },
  },
});
