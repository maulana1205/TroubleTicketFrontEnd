<script setup>
import { ref, onMounted, onUnmounted, computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/admin/Sidebar.vue'
import feather from 'feather-icons'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import axios from 'axios'

const route = useRoute()
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)

const showUserMenu = ref(false)
const showNotifications = ref(false)
const notifications = ref([])

// Toggle dropdown
const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}
const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value
}

// Detect click outside
const handleClickOutside = (e) => {
  const userDropdown = document.querySelector('.user-menu')
  if (userDropdown && !userDropdown.contains(e.target)) {
    showUserMenu.value = false
    showNotifications.value = false
  }
}

// Fetch Notifications
const fetchNotifications = async () => {
  try {
    const res = await axios.get('/notifications')
    const data = res.data
    notifications.value = Array.isArray(data)
      ? data
      : Array.isArray(data.data)
        ? data.data
        : []
  } catch (e) {
    console.error('Gagal ambil notifikasi', e)
    notifications.value = []
  }
}

// Mark notification as read
const markAsRead = async (id) => {
  try {
    await axios.post(`/notifications/${id}/read`)
    const notif = notifications.value.find(n => n.id === id)
    if (notif) notif.is_read = 1
  } catch (e) {
    console.error('Gagal tandai notifikasi', e)
  }
}

// Hitung jumlah belum dibaca
const unreadCount = computed(() =>
  Array.isArray(notifications.value)
    ? notifications.value.filter(n => !n.is_read).length
    : 0
)

// Lifecycle
onMounted(async () => {
  document.addEventListener('click', handleClickOutside)

  if (!user.value) {
    await authStore.checkAuth()
  }

  await fetchNotifications()
  await nextTick()
  feather.replace()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Watch update feather icons saat menu dibuka atau notifikasi berubah
watch([showUserMenu, showNotifications, notifications], async () => {
  await nextTick()
  feather.replace()
})
</script>

<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <main class="flex-1 overflow-x-hidden overflow-y-auto">
      <!-- Topbar -->
      <div class="bg-white shadow-sm sticky top-0 z-10">
        <div class="flex items-center justify-between px-6 py-4">
          <h2 class="text-xl font-semibold text-gray-800">{{ route.meta.title }}</h2>

          <div class="flex items-center space-x-4">
            <!-- Notifikasi -->
            <div class="relative user-menu">
              <button @click.stop="toggleNotifications"
                class="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full">
                <i data-feather="bell" class="w-6 h-6"></i>
                <span
                  v-if="unreadCount > 0"
                  class="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white">
                </span>
              </button>

              <!-- Dropdown Notifikasi -->
              <div
                v-if="showNotifications"
                class="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-100 z-50 max-h-96 overflow-y-auto"
              >
                <div v-if="notifications.length" class="divide-y divide-gray-100">
                  <div
                    v-for="notif in notifications"
                    :key="notif.id"
                    class="px-4 py-3 hover:bg-gray-50 cursor-pointer flex justify-between items-start"
                    @click="markAsRead(notif.id)"
                    :class="{ 'bg-gray-100': notif.is_read }"
                  >
                    <div class="text-sm text-gray-700">{{ notif.message }}</div>
                    <span v-if="!notif.is_read" class="text-xs text-blue-500">Baru</span>
                  </div>
                </div>
                <div v-else class="px-4 py-3 text-sm text-gray-500 text-center">
                  Tidak ada notifikasi
                </div>
              </div>
            </div>

            <!-- User Menu -->
            <div class="relative user-menu">
              <button @click.stop="toggleUserMenu"
                class="flex items-center bg-blue-100 px-4 py-2 rounded-full hover:bg-blue-100">
                <img
                  :src="user?.avatar ?? `https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff`"
                  class="w-8 h-8 rounded-full object-cover"
                />
                <span class="ml-3 text-sm font-medium text-gray-700">{{ user?.name }}</span>
                <i data-feather="chevron-down" class="w-4 h-4 ml-2 text-gray-500"></i>
              </button>

              <!-- Dropdown Profil -->
              <div v-if="showUserMenu"
                class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
                <router-link to="/admin/profile"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  Profil
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Page Content -->
      <div class="p-6 space-y-6">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>
