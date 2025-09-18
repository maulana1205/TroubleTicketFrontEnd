<script setup>
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useTicketStore } from '@/stores/ticket'
import { capitalize } from 'lodash'
import feather from 'feather-icons'
import { DateTime } from 'luxon'
import { useRoute } from 'vue-router'

const ticketStore = useTicketStore()
const { success, error, loading } = storeToRefs(ticketStore)
const { fetchTicket, createTicketReply } = ticketStore

const route = useRoute()

const ticket = ref({})
const form = ref({
  content: '',
  attachment: null,
})
const preview = ref(null)

const fetchTicketDetail = async () => {
  const response = await fetchTicket(route.params.code)
  ticket.value = response
}

const handleFileChange = (e) => {
  const file = e.target.files[0]
  form.value.attachment = file

  if (file && file.type.startsWith('image/')) {
    preview.value = URL.createObjectURL(file)
  } else {
    preview.value = null
  }
}

const handleSubmit = async () => {
  const payload = new FormData()
  payload.append('content', form.value.content)
  if (form.value.attachment) {
    payload.append('attachment', form.value.attachment)
  }

  await createTicketReply(route.params.code, payload)

  error.value = null
  form.value.content = ''
  form.value.attachment = null
  preview.value = null
  await fetchTicketDetail()
}

const isImage = (url) => {
  if (!url) return false
  return /\.(png|jpe?g|gif|bmp|webp)$/i.test(url)
}

onMounted(async () => {
  await fetchTicketDetail()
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
      Kembali ke Dashboard
    </RouterLink>
  </div>

  <!-- Ticket Info -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
    <div class="p-6">
      <h1 class="text-2xl font-bold text-gray-800">{{ ticket.title }}</h1>
      <div class="mt-2 flex items-center space-x-4">
        <span class="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
          {{ capitalize(ticket.status) }}
        </span>
        <span class="px-3 py-1 text-sm font-medium text-red-700 bg-red-100 rounded-full">
          {{ capitalize(ticket.priority) }}
        </span>
      </div>
      <div class="text-sm text-gray-500 mt-1">
        #{{ ticket.code }} · {{ DateTime.fromISO(ticket.created_at).toFormat('dd MMMM yyyy, HH:mm') }}
      </div>
    </div>
  </div>

  <!-- Replies -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100">
    <div
      class="p-6 border-b border-gray-100"
      v-for="reply in ticket.ticket_replies"
      :key="reply.id"
    >
      <div class="flex items-start space-x-4">
        <img
          :src="`https://ui-avatars.com/api/?name=${reply.user.name}&background=0D8ABC&color=fff`"
          class="w-10 h-10 rounded-full"
        />
        <div class="flex-1">
          <h4 class="text-sm font-medium text-gray-800">{{ reply.user.name }}</h4>
          <p class="text-xs text-gray-500">
            {{ DateTime.fromISO(reply.created_at).toFormat('dd MMM yyyy, HH:mm') }}
          </p>
          <p class="mt-2 text-sm text-gray-800">{{ reply.content }}</p>

          <div v-if="reply.attachment_url" class="mt-2">
            <div v-if="isImage(reply.attachment_url)">
              <img :src="reply.attachment_url" class="w-32 rounded border" />
            </div>
            <a
              :href="reply.attachment_url"
              target="_blank"
              class="text-blue-500 text-sm underline inline-block mt-1"
            >
              Unduh Lampiran
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Reply Form -->
  <div class="p-6 border-t border-gray-100 bg-white rounded-b-xl">
    <h4 class="text-sm font-medium text-gray-800 mb-4">Tambah Balasan</h4>
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <textarea
          v-model="form.content"
          class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm"
          placeholder="Tulis balasan Anda di sini..."
          rows="4"
        ></textarea>
      </div>

      <div>
        <label class="text-sm font-medium text-gray-700 block">Lampiran (opsional)</label>
        <input type="file" @change="handleFileChange" class="text-sm" />
        <div v-if="preview" class="mt-2">
          <img :src="preview" alt="Preview" class="w-32 rounded border" />
        </div>
      </div>

      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">
          Maksimal 1 file. Format gambar atau dokumen.
        </span>
        <button
          class="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
          :disabled="loading"
        >
          <i data-feather="send" class="w-4 h-4 inline-block mr-2"></i>
          <span v-if="!loading">Kirim Balasan</span>
          <span v-else>Loading...</span>
        </button>
      </div>
    </form>
  </div>
</template>
