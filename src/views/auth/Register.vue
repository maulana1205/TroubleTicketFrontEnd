<script setup>
import { useAuthStore } from '@/stores/Auth'
import { storeToRefs } from 'pinia'
import { ref, onMounted, nextTick, watch } from 'vue'
import feather from 'feather-icons'

const store = useAuthStore()
const { loading, error } = storeToRefs(store)
const { register } = store

const form = ref({
  name: '',
  email: '',
  password: '',
  role: 'user',
})

// ✅ Toggling password visibility
const showPassword = ref(false)

const handleSubmit = async () => {
  try {
    await register(form.value)
  } catch (err) {
    console.error('Validation Error:', err?.response?.data?.errors)
  }
}

// Replace feather icons on mount
onMounted(() => {
  nextTick(() => feather.replace())
})

// Replace feather icons again after showPassword toggle
watch(showPassword, async () => {
  await nextTick()
  feather.replace()
})
</script>

<template>
  <div class="p-6 bg-white rounded-lg shadow-sm max-w-xl mx-auto">
    <h2 class="text-xl font-semibold mb-6 text-gray-800">Register Pengguna</h2>

    <form class="space-y-5" @submit.prevent="handleSubmit">
      <!-- Name -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Nama Lengkap</label>
        <div class="relative mt-1">
          <input
            v-model="form.name"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Nama Lengkap"
            :class="{ 'border-red-500 ring-red-500': error?.name }"
          />
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <i data-feather="user" class="w-4 h-4 text-gray-400"></i>
          </div>
        </div>
        <p class="text-xs text-red-500 mt-1" v-if="error?.name">{{ error.name.join(', ') }}</p>
      </div>

      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Email</label>
        <div class="relative mt-1">
          <input
            v-model="form.email"
            type="email"
            class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="nama@perusahaan.com"
            :class="{ 'border-red-500 ring-red-500': error?.email }"
          />
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <i data-feather="mail" class="w-4 h-4 text-gray-400"></i>
          </div>
        </div>
        <p class="text-xs text-red-500 mt-1" v-if="error?.email">{{ error.email.join(', ') }}</p>
      </div>

      <!-- Password -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Password</label>
        <div class="relative mt-1">
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="********"
            :class="{ 'border-red-500 ring-red-500': error?.password }"
          />
          <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button type="button" class="text-gray-400 hover:text-gray-600" @click="showPassword = !showPassword">
              <i :data-feather="showPassword ? 'eye-off' : 'eye'" class="w-4 h-4"></i>
            </button>
          </div>
        </div>
        <p class="text-xs text-red-500 mt-1" v-if="error?.password">{{ error.password.join(', ') }}</p>
      </div>

      <!-- Role -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Role</label>
        <select
          v-model="form.role"
          class="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <p class="text-xs text-red-500 mt-1" v-if="error?.role">{{ error.role.join(', ') }}</p>
      </div>

      <!-- Submit -->
      <div>
        <button
          type="submit"
          class="w-full py-2 px-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <span v-if="!loading">Register</span>
          <span v-else>Loading...</span>
        </button>
      </div>
    </form>
  </div>
</template>
