<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div
    class="min-h-screen bg-cover bg-center flex items-center justify-end px-4"
    style="background-image: url('/cover-2.png')"
  >
    <!-- Form Login di sebelah kanan -->
    <div class="bg-white bg-opacity-90 backdrop-blur-sm shadow-lg rounded-xl w-full max-w-md p-8 space-y-6 mr-4">
      <!-- Logo & Judul -->
      <div class="text-center">
        <img
          src="/bach-logo.png"
          alt="Logo"
          class="w-15 h-15 mx-auto mb-4"
        />
        <h2 class="text-2xl font-bold text-gray-900">TroubleTicketBMG</h2>
        <p class="text-xl font-bold text-gray-600">{{ title }}</p>
      </div>

      <!-- Slot isi form -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>