<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'

const authStore = useAuthStore()
const { loading, error } = storeToRefs(authStore)
const { login } = authStore

const from = ref({
  email: '',
  password: ''
})

const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
  const input = document.getElementById("password")
  input.type = showPassword.value ? "text" : "password"
  feather.replace()
}

onMounted(() => {
  feather.replace()
})

const handleSubmit = async () => {
  await login(from.value)

  if (error.value === 'unauthorized') {
    from.value.password = ''
    alert('email or password is incorrect')
  }
}
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <div>
      <label for="email" class="block text-sm font-medium text-gray-800">Email</label>
      <div class="mt-1 relative">
        <input v-model="from.email" type="email" id="email" name="email" required class="w-full px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-5" placeholder="nama@perusahaan.com">
      </div>
    </div>

    <div>
      <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
      <div class="mt-1 relative">
        <input v-model="from.password" :type="showPassword ? 'text' : 'password'" id="password" name="password" required class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" placeholder="********">
        <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
          <button type="button" class="text-gray-400 hover:text-gray-600 focus:outline-none" @click="togglePassword">
            <i :data-feather="showPassword ? 'eye-off' : 'eye'" class="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <input type="checkbox" id="remember-me" name="remember-me" class="h-4 w-4 text-blue-600 focus:ring-blur-500 border-gray-300 rounded">
        <label for="remember-me" class="ml-2 block text-sm text-gray-700">Remember me</label>
      </div>
      <a href="#" class="text-sm text-blue-600 hover:text-blue-800">Forgot your password?</a>
    </div>

    <div>
      <button type="submit"
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
        <span v-if="!loading">Masuk</span>
        <span v-else>Loading...</span>
      </button>
    </div>

    <div class="mt-6">
      <div class="relative">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-300"></div>
        </div>
        <div class="relative flex justify-center text-sm">
          <span class="px-2 bg-white text-gray-500">Atau masuk dengan</span>
        </div>
      </div>
    </div>
  </form>
</template>
