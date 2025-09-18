<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notification'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'

// State untuk dropdown
const showUserMenu = ref(false)
const showNotificationMenu = ref(false)

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const toggleNotificationMenu = () => {
  showNotificationMenu.value = !showNotificationMenu.value
}

// Store user
const authStore = useAuthStore()
const { user } = storeToRefs(authStore)
const { logout } = authStore

// Store notifikasi
const notificationStore = useNotificationStore()
const { notifications } = storeToRefs(notificationStore)

const unreadCount = computed(() =>
  notifications.value.filter(n => !n.is_read).length
)

const markAllAsRead = async () => {
  for (const notif of notifications.value) {
    if (!notif.is_read) {
      await notificationStore.markAsRead(notif.id)
    }
  }
}

const handleLogout = async () => {
  await logout()
}

onMounted(async () => {
  await authStore.checkAuth()
  await notificationStore.fetchNotifications()
  feather.replace()
})

watch([showUserMenu, showNotificationMenu, notifications], () => {
  feather.replace()
})
</script>

<template>
  <nav class="bg-white shadow-sm sticky top-0 z-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <!-- Logo -->
        <router-link :to="{ name: 'app.dashboard' }" class="flex items-center">
          <div class="flex items-center justify-center gap-x-2 py-6">
      <img
        src="/bach-logo.png"
        alt="Logo"
        class="w-13 h-10"
      />
      <div class="text-left">
        <h1 class="text-xl font-bold text-blue-900">TroubleTicketBMG</h1>
      </div>
    </div>
        </router-link>

        <div class="flex items-center space-x-4">
          <!-- Notification Bell -->
          <div class="relative">
            <button @click="toggleNotificationMenu"
              class="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full">
              <i data-feather="bell" class="w-6 h-6"></i>
              <span
                v-if="unreadCount > 0"
                class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping">
              </span>
            </button>

            <!-- Notifikasi Dropdown -->
            <div v-if="showNotificationMenu"
              class="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
              <div v-if="notifications.length === 0" class="px-4 py-2 text-sm text-gray-500">
                Tidak ada notifikasi.
              </div>
              <div v-else>
                <div v-for="notif in notifications" :key="notif.id"
                  class="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                  @click="notificationStore.markAsRead(notif.id)">
                  <div :class="notif.is_read ? '' : 'font-semibold'">
                    {{ notif.message }}
                  </div>
                  <div class="text-xs text-gray-400">{{ notif.created_at }}</div>
                </div>
                <div class="border-t border-gray-100 my-1"></div>
                <button @click="markAllAsRead"
                  class="block w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-gray-50">
                  Tandai semua telah dibaca
                </button>
              </div>
            </div>
          </div>

          <!-- User Dropdown -->
          <div class="relative">
            <button @click="toggleUserMenu"
              class="flex items-center bg-gray-50 px-4 py-2 rounded-full hover:bg-gray-100">
              <img
                :src="user?.avatar ?? `https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff`"
                class="w-8 h-8 rounded-full object-cover"
              />
              <span class="ml-2 text-sm font-medium text-gray-700">{{ user?.name }}</span>
              <i data-feather="chevron-down" class="w-4 h-4 ml-2 text-gray-500"></i>
            </button>

            <!-- Menu dropdown -->
            <div v-if="showUserMenu"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
              <router-link
                to="/profile"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Profil
              </router-link>
              <div class="border-t border-gray-100 my-1"></div>
              <a href="#" @click="handleLogout"
                class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                Keluar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>
