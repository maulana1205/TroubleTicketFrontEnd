<script setup>
import { useAuthStore } from '@/stores/Auth';

const authStore = useAuthStore();
const handleLogout = async () => {
  await authStore.logout();
};
</script>
<template>
  <aside class="w-64 bg-white shadow-lg">
    <!-- Logo + Judul -->
    <div class="flex items-center justify-center gap-x-2 py-6">
      <img
        src="/bach-logo.png"
        alt="Logo"
        class="w-13 h-10"
      />
      <div class="text-left">
        <h1 class="text-xl font-bold text-blue-900">Ticketing Admin</h1>
      </div>
    </div>

    <div class="mt-6">
      <nav>
        <RouterLink
          :to="{ name: 'admin.dashboard' }"
          class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
          :class="{ 'bg-blue-50 border-l-4 border-blue-600': $route.name === 'admin.dashboard' }"
        >
          <i data-feather="home" class="w-5 h-5 mr-3"></i>
          Dashboard
        </RouterLink>

        <RouterLink
          :to="{ name: 'admin.ticket' }"
          class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
          :class="{ 'bg-blue-50 border-l-4 border-blue-600': $route.name === 'admin.ticket' }"
        >
          <i data-feather="tag" class="w-5 h-5 mr-3"></i>
          Tiket
        </RouterLink>

        <RouterLink
          :to="{ name: 'register' }"
          class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
          :class="{ 'bg-blue-50 border-l-4 border-blue-600': $route.name === 'register' }"
        >
          <i data-feather="file-minus" class="w-5 h-5 mr-3"></i>
          Register
        </RouterLink>
        <RouterLink
          :to="{ name: 'admin.export' }"
            class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
          :class="{ 'bg-blue-50 border-l-4 border-blue-600': $route.name === 'admin.export' }">
          <i data-feather="download" class="w-5 h-5 mr-3"></i>
           Export Laporan
          </RouterLink>
        <a
          @click="handleLogout"
          class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200 mt-6"
        >
          <i data-feather="log-out" class="w-5 h-5 mr-3"></i>
          Logout
        </a>
      </nav>
    </div>
  </aside>
</template>
