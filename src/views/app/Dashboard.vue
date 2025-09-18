<script setup>
import { onMounted, ref, watch } from 'vue';
import { useTicketStore } from '@/stores/ticket';
import { storeToRefs } from 'pinia';
import { debounce } from 'lodash';
import feather from 'feather-icons';
import { DateTime } from 'luxon';
import { RouterLink } from 'vue-router';
import { capitalize } from 'lodash';

const ticketStore = useTicketStore();
const { tickets } = storeToRefs(ticketStore);
const { fetchTickets } = ticketStore;

const filters = ref({
  search: '',
  status: '',
  priority: '',
  date: '',
});

watch(
  filters,
  debounce(async () => {
    await fetchTickets(filters.value);
  }, 300),
  { deep: true }
);

onMounted(async () => {
  await fetchTickets();
  feather.replace();
});
</script>

<template>
  <div class="p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">Tiket Saya</h1>
        <p class="text-sm text-gray-500">Kelola dan pantau status tiket Anda</p>
      </div>
      <RouterLink
        :to="{ name: 'app.ticket.create' }"
        class="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
      >
        <i data-feather="plus" class="w-4 h-4 mr-2"></i>
        Buat Tiket Baru
      </RouterLink>
    </div>

    <!-- Filters -->
    <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
      <input
        v-model="filters.search"
        type="text"
        placeholder="Cari tiket..."
        class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
      />

      <select v-model="filters.status" class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm">
        <option value="">Semua Status</option>
        <option value="open">Open</option>
        <option value="onprogress">On Progress</option>
        <option value="resolved">Resolved</option>
        <option value="rejected">Rejected</option>
      </select>

      <select v-model="filters.priority" class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm">
        <option value="">Semua Prioritas</option>
        <option value="low">Rendah</option>
        <option value="medium">Sedang</option>
        <option value="high">Tinggi</option>
      </select>

      <select v-model="filters.date" class="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm">
        <option value="">Semua Tanggal</option>
        <option value="today">Hari Ini</option>
        <option value="week">Minggu Ini</option>
        <option value="month">Bulan Ini</option>
      </select>
        </div>
    </div>

<!-- TODO: Add tickets list -->
<!-- Hint: Display tickets in card format with title, status, priority, code, dates and replies -->
<div class="space-y-4">
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    v-for="ticket in tickets"
    :key="ticket.code"
  >
    <RouterLink
      :to="{ name: 'app.ticket.detail', params: { code: ticket.code } }"
      class="block p-6"
    >
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <div class="flex items-center space-x-3">
            <h3 class="text-lg font-semibold text-gray-800">
              {{ ticket.title }}
            </h3>
            <span
              class="px-3 py-1 text-sm rounded-lg"
              :class="{
                'text-blue-700 bg-blue-100': ticket.status === 'open',
                'text-yellow-700 bg-yellow-100': ticket.status === 'onprogress',
                'text-green-700 bg-green-100': ticket.status === 'resolved',
                'text-red-700 bg-red-100': ticket.status === 'rejected'
              }">
              {{ capitalize(ticket.status) }}
            </span>

            <span
              class="px-3 py-1 text-sm rounded-lg"
              :class="{
                'text-blue-700 bg-blue-100': ticket.status === 'minor',
                'text-yellow-700 bg-yellow-100': ticket.status === 'major',
                'text-green-700 bg-green-100': ticket.status === 'critical',
              }">
              {{ capitalize(ticket.priority) }}
              </span>
          </div>

          <div class="text-sm text-gray-500 mt-1">
            #{{ ticket.code }} · Dibuat pada
            {{ DateTime.fromISO(ticket.created_at).toFormat('dd MMMM yyyy, HH:mm') }}
          </div>

          <p class="text-sm text-gray-600 mt-2">
            {{ ticket.description }}
          </p>

          <div class="mt-4 flex items-center space-x-4">
            <div class="flex items-center text-sm text-gray-500">
              <i data-feather="message-square" class="w-4 h-4 mr-1"></i>
              <span>{{ ticket.ticket_replies.length }} balasan</span>
            </div>
            <div class="flex items-center text-sm text-gray-500">
              <i data-feather="clock" class="w-4 h-4 mr-1"></i>
              <span>
                Terakhir diupdate
                {{ DateTime.fromISO(ticket.updated_at).toFormat('dd MMMM yyyy, HH:mm') }}
              </span>
            </div>
          </div>
        </div>
        <div class="self-center">
          <i data-feather="chevron-right" class="w-5 h-5 text-gray-400"></i>
        </div>
      </div>
    </RouterLink>
  </div>
</div>

</template>
