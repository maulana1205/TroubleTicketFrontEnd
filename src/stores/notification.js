import { defineStore } from 'pinia'
import { ref } from 'vue'
import { axiosInstance } from '@/plugins/axios'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([])

  const fetchNotifications = async () => {
    try {
      const response = await axiosInstance.get('/notifications')
      notifications.value = response.data.data
    } catch (error) {
      console.error('Gagal memuat notifikasi:', error)
    }
  }

  const markAsRead = async (id) => {
    try {
      await axiosInstance.post(`/notifications/${id}/read`)
      const notif = notifications.value.find(n => n.id === id)
      if (notif) {
        notif.is_read = true
      }
    } catch (error) {
      console.error('Gagal menandai notifikasi dibaca:', error)
    }
  }

  return {
    notifications,
    fetchNotifications,
    markAsRead,
  }
})
