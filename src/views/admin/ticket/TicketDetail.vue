<script setup>
import { onMounted, ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTicketStore } from '@/stores/ticket'
import { capitalize } from 'lodash'
import feather from 'feather-icons'
import { DateTime } from 'luxon'
import { useRoute } from 'vue-router'

const route = useRoute()
const ticket = ref(null)
const form = ref({ status: '', content: '', attachment: null })
const preview = ref(null)

const ticketStore = useTicketStore()
const { success, error, loading } = storeToRefs(ticketStore)
const { fetchTicket, createTicketReply } = ticketStore

const fetchTicketDetail = async () => {
  const response = await fetchTicket(route.params.code)
  if (response) {
    ticket.value = response
    form.value.status = response.status
  }
}

const attachmentUrl = computed(() => ticket.value?.attachment_url || null)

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
  payload.append('status', form.value.status)
  payload.append('content', form.value.content)
  if (form.value.attachment) payload.append('attachment', form.value.attachment)

  await createTicketReply(route.params.code, payload)

  form.value.content = ''
  form.value.attachment = null
  preview.value = null
  await fetchTicketDetail()
}

function isImage(url) {
  if (!url) return false
  return /\.(png|jpe?g|gif|bmp|webp)$/i.test(url)
}

onMounted(async () => {
  await fetchTicketDetail()
  feather.replace()
})
</script>

<template>
  <div v-if="ticket" class="p-6">
    <!-- Ticket Info -->
    <div class="bg-white rounded-xl shadow-sm border mb-6">
      <div class="p-6 space-y-4">
        <h3 class="text-xl font-semibold text-gray-800">{{ ticket.title }}</h3>
        <p class="text-sm text-gray-700"><strong>Deskripsi:</strong> {{ ticket.description }}</p>
        <p class="text-sm"><strong>NIK:</strong> {{ ticket.nik ?? '-' }}</p>
        <p class="text-sm"><strong>Merk:</strong> {{ ticket.merk ?? '-' }}</p>
        <p class="text-sm"><strong>Serial Number:</strong> {{ ticket.sn ?? '-' }}</p>

        <div v-if="attachmentUrl" class="mt-4">
          <h4 class="font-semibold mb-1">Lampiran:</h4>
          <div v-if="isImage(attachmentUrl)">
            <img :src="attachmentUrl" alt="Lampiran" class="max-w-sm border rounded" />
          </div>
          <a :href="attachmentUrl" download class="text-blue-500 underline mt-2 inline-block">Unduh Lampiran</a>
        </div>

        <div class="flex space-x-2 text-sm mt-4">
          <span
            class="px-3 py-1 rounded"
            :class="{
              'bg-blue-100 text-blue-700': ticket.status === 'open',
              'bg-yellow-100 text-yellow-700': ticket.status === 'onprogress',
              'bg-green-100 text-green-700': ticket.status === 'resolved',
              'bg-red-100 text-red-700': ticket.status === 'rejected'
            }"
          >
            {{ capitalize(ticket.status) }}
          </span>

          <span
            class="px-3 py-1 rounded"
            :class="{
              'bg-blue-100 text-blue-700': ticket.priority === 'minor',
              'bg-yellow-100 text-yellow-700': ticket.priority === 'major',
              'bg-red-100 text-red-700': ticket.priority === 'critical',
            }"
          >
            {{ capitalize(ticket.priority) }}
          </span>

          <span class="text-gray-500">Dilaporkan oleh: {{ ticket.user?.name }}</span>
        </div>
      </div>
    </div>

    <!-- Ticket Replies -->
    <div class="bg-white rounded-xl shadow-sm border mb-6">
      <template v-if="ticket.ticket_replies?.length > 0">
        <div v-for="reply in ticket.ticket_replies" :key="reply.id" class="p-6 border-b">
          <div class="flex items-start space-x-4">
            <img
              :src="`https://ui-avatars.com/api/?name=${reply.user.name}&background=0D8ABC&color=fff`"
              class="w-10 h-10 rounded-full"
            />
            <div>
              <p class="text-sm font-medium">{{ reply.user.name }}</p>
              <p class="text-xs text-gray-500">
                {{ DateTime.fromISO(reply.created_at).toFormat('dd MMM yyyy, HH:mm') }}
              </p>
              <p class="mt-2 text-sm">{{ reply.content }}</p>

              <div v-if="reply.attachment_url" class="mt-2">
                <div v-if="isImage(reply.attachment_url)">
                  <img :src="reply.attachment_url" alt="Reply Attachment" class="w-32 rounded border" />
                </div>
                <a :href="reply.attachment_url" download class="text-blue-500 underline text-sm inline-block">Unduh Lampiran</a>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="p-6 text-gray-500">Belum ada tanggapan.</div>
      </template>
    </div>

    <!-- Reply Form -->
    <div class="bg-white p-6 rounded-xl shadow-sm border">
      <h4 class="text-md font-medium mb-4">Tambah Jawaban</h4>
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-gray-700">Status Ticket</label>
          <select
            v-model="form.status"
            class="w-full px-3 py-2 border rounded text-sm"
          >
            <option value="open">Open</option>
            <option value="onprogress">On Progress</option>
            <option value="resolved">Resolved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <textarea
            v-model="form.content"
            rows="4"
            class="w-full px-3 py-2 border rounded text-sm"
            placeholder="Tulis jawaban..."
          ></textarea>
        </div>

        <div>
          <label for="attachment" class="block text-sm font-medium text-gray-700">Lampiran (opsional)</label>
          <input type="file" id="attachment" @change="handleFileChange" class="text-sm" />
          <div v-if="preview" class="mt-2">
            <img :src="preview" alt="Preview" class="w-32 rounded border" />
          </div>
        </div>

        <div class="text-right">
          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded text-sm"
          >
            <i data-feather="send" class="w-4 h-4 inline-block mr-2"></i>
            <span v-if="!loading">Kirim</span>
            <span v-else>Loading...</span>
          </button>
        </div>
      </form>
    </div>
  </div>

  <div v-else class="p-6 text-center text-gray-500">Loading detail ticket...</div>
</template>
