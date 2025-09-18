<script setup>
import { onMounted, ref } from 'vue'
import { useTicketStore } from '@/stores/ticket'
import { storeToRefs } from 'pinia'
import feather from 'feather-icons'

const ticketStore = useTicketStore()
const { success, error, loading } = storeToRefs(ticketStore)
const { createTicket } = ticketStore

const form = ref({
  title: '',
  description: '',
  priority: '',
  nik: '',
  merk: '',
  sn: '',
  attachment: null,
})

const handleFileChange = (e) => {
  form.value.attachment = e.target.files[0]
}

const handleSubmit = async () => {
  const formData = new FormData()
  for (const key in form.value) {
    if (form.value[key] !== null) {
      formData.append(key, form.value[key])
    }
  }

  await createTicket(formData)
}

onMounted(() => {
  feather.replace()
})
</script>


<template>
  <div class="mb-6">
    <RouterLink
      :to="{ name: 'app.dashboard' }"
      class="inline-flex items-center text-sm text-gray-600 hover:text-gray-800"
    >
      <i data-feather="arrow-left" class="w-4 h-4 mr-2"></i>
      Kembali ke Daftar Tiket
    </RouterLink>
  </div>

  <div class="bg-white rounded-xl shadow-sm border border-gray-100">
    <div class="p-6 border-b border-gray-100">
      <h1 class="text-2xl font-bold text-gray-800">Buat Tiket Baru</h1>
      <p class="text-sm text-gray-500 mt-1">
        Isi form di bawah ini untuk membuat tiket baru
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
      <!-- Judul -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">Judul Tiket</label>
        <input
          type="text"
          id="title"
          v-model="form.title"
          placeholder="Contoh: Hardware atau Software"
          class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <p v-if="error?.title" class="text-xs text-red-500 mt-1">
          {{ error.title }}
        </p>
      </div>

      <!-- NIK -->
<div>
  <label for="nik" class="block text-sm font-medium text-gray-700 mb-2">NIK KARYAWAN</label>
  <input
    id="nik"
    v-model="form.nik"
    type="text"
    placeholder="Contoh: 2400XXXX"
    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
  />
</div>

<!-- Merk -->
<div>
  <label for="merk" class="block text-sm font-medium text-gray-700 mb-2">Merk Laptop</label>
  <input
    id="merk"
    v-model="form.merk"
    type="text"
    placeholder="Contoh: Lenovo, HP, Dell"
    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
  />
</div>

<!-- SN -->
<div>
  <label for="sn" class="block text-sm font-medium text-gray-700 mb-2">Serial Number</label>
  <input
    id="sn"
    v-model="form.sn"
    type="text" 
    placeholder="Contoh: SN123456789"
    class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
  />
</div>

      <!-- Deskripsi -->
      <div>
        <label for="description" class="block text-sm font-medium text-gray-700 mb-2">Deskripsi Masalah</label>
        <textarea
          id="description"
          v-model="form.description"
          rows="6"
          placeholder="Jelaskan masalah Anda secara detail. Sertakan informasi seperti:
- Kapan masalah mulai terjadi
- Apa yang sudah Anda coba
- Dampak masalah terhadap pekerjaan"
          class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        ></textarea>
        <p v-if="error?.description" class="text-xs text-red-500 mt-1">
          {{ error.description }}
        </p>
      </div>
      <!-- Attachment -->
<div>
  <label for="attachment" class="block text-sm font-medium text-gray-700 mb-2">Attachment</label>
  <input
    id="attachment"
    type="file"
    @change="handleFileChange"
    class="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg"
  />
  <p v-if="error?.attachment" class="text-xs text-red-500 mt-1">
    {{ error.attachment }}
  </p>
</div>

      <!-- Prioritas -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Prioritas</label>
        <div class="grid grid-cols-3 gap-4">
          <!-- Rendah -->
          <label
            class="relative flex cursor-pointer rounded-lg border"
            :class="form.priority === 'minor' ? 'border-green-200 bg-green-50' : 'border-gray-200'"
          >
            <input type="radio" v-model="form.priority" value="minor" class="sr-only" />
            <div class="flex w-full items-center justify-between p-4">
              <div class="text-sm">
                <p class="font-medium text-gray-900">Minor</p>
                <p class="text-gray-500">Tidak mendesak</p>
              </div>
              <div class="shrink-0 text-green-600" v-show="form.priority === 'minor'">
                <i data-feather="check-circle" class="w-6 h-6"></i>
              </div>
            </div>
          </label>

          <!-- Sedang -->
          <label
            class="relative flex cursor-pointer rounded-lg border"
            :class="form.priority === 'major' ? 'border-yellow-200 bg-yellow-50' : 'border-gray-200'"
          >
            <input type="radio" v-model="form.priority" value="major" class="sr-only" />
            <div class="flex w-full items-center justify-between p-4">
              <div class="text-sm">
                <p class="font-medium text-gray-900">Major</p>
                <p class="text-gray-500">Normal</p>
              </div>
              <div class="shrink-0 text-yellow-600" v-show="form.priority === 'major'">
                <i data-feather="check-circle" class="w-6 h-6"></i>
              </div>
            </div>
          </label>

          <!-- Tinggi -->
          <label
            class="relative flex cursor-pointer rounded-lg border"
            :class="form.priority === 'critical' ? 'border-red-200 bg-red-50' : 'border-gray-200'"
          >
            <input type="radio" v-model="form.priority" value="critical" class="sr-only" />
            <div class="flex w-full items-center justify-between p-4">
              <div class="text-sm">
                <p class="font-medium text-gray-900">Critical</p>
                <p class="text-gray-500">Mendesak</p>
              </div>
              <div class="shrink-0 text-red-600" v-show="form.priority === 'critical'">
                <i data-feather="check-circle" class="w-6 h-6"></i>
              </div>
            </div>
          </label>
        </div>
        <p v-if="error?.priority" class="text-xs text-red-500 mt-1">
          {{ error.priority }}
        </p>
      </div>

      <!-- Tombol Submit -->
      <div class="pt-2">
        <button
          type="submit"
          class="w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          :disabled="loading"
        >
          <span v-if="!loading">Buat Tiket</span>
          <span v-else>Membuat...</span>
        </button>
      </div>

      <!-- Pesan Sukses -->
      <div
        v-if="success"
        class="p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg"
      >
        Tiket berhasil dibuat!
      </div>

      <!-- Pesan Error -->
      <div
        v-if="error && typeof error === 'object'"
        class="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg"
      >
        <p class="font-medium">Terjadi kesalahan:</p>
        <ul class="list-disc list-inside">
          <li v-for="(message, key) in error" :key="key">{{ message }}</li>
        </ul>
      </div>
    </form>
  </div>
</template>
