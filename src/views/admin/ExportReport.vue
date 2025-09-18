<script setup>
import { ref } from 'vue'
import { axiosInstance } from '@/plugins/axios'

const status = ref('')
const startDate = ref('')
const endDate = ref('')
const loading = ref(false)
const message = ref('')

const exportExcel = async () => {
  loading.value = true
  message.value = ''

  try {
    const response = await axiosInstance({
      url: '/export/tickets-replies',
      method: 'GET',
      responseType: 'blob',
      params: {
        status: status.value,
        start_date: startDate.value,
        end_date: endDate.value,
      },
    })

    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'tickets_replies_export.xlsx')
    document.body.appendChild(link)
    link.click()
    link.remove()

    message.value = 'Berhasil mengunduh laporan.'
  } catch (error) {
    console.error(error)
    message.value = 'Gagal mengunduh laporan.'
  } finally {
    loading.value = false
  }
  
}
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 bg-white shadow rounded">
    <h1 class="text-2xl font-semibold mb-4">Export Tiket & Balasan</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <div>
        <label class="block font-medium text-gray-700">Status</label>
        <select v-model="status" class="w-full px-3 py-2 border rounded">
          <option value="">Semua</option>
          <option value="open">Open</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      <div>
        <label class="block font-medium text-gray-700">Tanggal Mulai</label>
        <input type="date" v-model="startDate" class="w-full px-3 py-2 border rounded" />
      </div>

      <div>
        <label class="block font-medium text-gray-700">Tanggal Selesai</label>
        <input type="date" v-model="endDate" class="w-full px-3 py-2 border rounded" />
      </div>
    </div>

    <button
      @click="exportExcel"
      :disabled="loading"
      class="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      {{ loading ? 'Mengunduh...' : 'Export Excel' }}
    </button>

    <p v-if="message" class="mt-4 text-sm text-gray-600">{{ message }}</p>
  </div>
</template>
