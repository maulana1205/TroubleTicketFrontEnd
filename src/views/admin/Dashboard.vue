<script setup>
import { ref, onMounted, onUnmounted, nextTick, watch } from 'vue'
import Chart from 'chart.js/auto'
import { DateTime } from 'luxon'
import { useDashboardStore } from '@/stores/dashboard'
import { useTicketStore } from '@/stores/ticket'
import { storeToRefs } from 'pinia'

const dashboardStore = useDashboardStore()
const { statistics, chartLast7Days } = storeToRefs(dashboardStore)
const { fetchStatistics } = dashboardStore

const ticketStore = useTicketStore()
const { tickets } = storeToRefs(ticketStore)
const { fetchTickets } = ticketStore

const donutCanvas = ref(null)
const lineCanvas = ref(null)
let donutChart = null
let lineChart = null

const feather = window.feather

watch(statistics, async () => {
  if (statistics.value?.status_Distribution && donutChart) {
    donutChart.data.datasets[0].data = [
      statistics.value.status_Distribution.open ?? 0,
      statistics.value.status_Distribution.onprogress ?? 0,
      statistics.value.status_Distribution.resolved ?? 0,
      statistics.value.status_Distribution.rejected ?? 0,
    ]
    donutChart.update()
  }

  await nextTick()
  feather.replace()
}, { deep: true })

watch(chartLast7Days, async () => {
  if (chartLast7Days.value?.length && lineChart) {
    const labels = chartLast7Days.value.map(item => item.date)
    const openData = chartLast7Days.value.map(item => item.open)
    const resolvedData = chartLast7Days.value.map(item => item.resolved)

    lineChart.data.labels = labels
    lineChart.data.datasets[0].data = openData
    lineChart.data.datasets[1].data = resolvedData
    lineChart.update()
  }

  await nextTick()
  feather.replace()
}, { deep: true })

onMounted(async () => {
  await fetchTickets()
  await fetchStatistics()
  await nextTick()

  feather.replace()

  // Donut Chart
  const donutCtx = donutCanvas.value?.getContext('2d')
  if (donutCtx && statistics.value?.status_Distribution) {
    donutChart = new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: ['Open', 'OnProgress', 'Resolved', 'Rejected'],
        datasets: [{
          data: [
            statistics.value.status_Distribution.open ?? 0,
            statistics.value.status_Distribution.onprogress ?? 0,
            statistics.value.status_Distribution.resolved ?? 0,
            statistics.value.status_Distribution.rejected ?? 0,
          ],
          backgroundColor: ['#4CAF50', '#FFC107', '#2196F3', '#F44336'],
        }],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
        },
        cutout: '70%',
      },
    })
  }

  // Line Chart
  const lineCtx = lineCanvas.value?.getContext('2d')
  if (lineCtx && chartLast7Days.value?.length) {
    const labels = chartLast7Days.value.map(item => item.date)
    const openData = chartLast7Days.value.map(item => item.open)
    const resolvedData = chartLast7Days.value.map(item => item.resolved)

    lineChart = new Chart(lineCtx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Open',
            data: openData,
            borderColor: '#4CAF50',
            backgroundColor: '#4CAF50',
            fill: false,
            tension: 0.4,
          },
          {
            label: 'Resolved',
            data: resolvedData,
            borderColor: '#2196F3',
            backgroundColor: '#2196F3',
            fill: false,
            tension: 0.4,
          }
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            stepSize: 1
          }
        }
      }
    })
  }
})

onUnmounted(() => {
  if (donutChart) donutChart.destroy()
  if (lineChart) lineChart.destroy()
})
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <!-- Total Tiket -->
    <div class="bg-blue-200 rounded-xl shadow-sm p-6 border border-gray-100">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-sm text-gray-600">Total Tiket</p>
          <h3 class="text-2xl font-bold text-gray-800">{{ statistics?.total_Tickets ?? 0 }}</h3>
        </div>
        <div class="p-2 bg-blue-50 rounded-lg">
          <i data-feather="tag" class="w-6 h-6 text-blue-500"></i>
        </div>
      </div>
      <div class="mt-4 flex items-center text-sm">
        <i :data-feather="statistics?.total_diff >= 0 ? 'trending-up' : 'trending-down'"
           :class="statistics?.total_diff >= 0 ? 'text-green-500' : 'text-red-500'"
           class="w-4 h-4 mr-1"></i>
        <span :class="statistics?.total_diff >= 0 ? 'text-green-500' : 'text-red-500'">
          {{ statistics?.total_diff ?? 0 }}%
        </span>
        <span class="text-gray-500 ml-1">vs bulan lalu</span>
      </div>
    </div>

    <!-- Tiket Aktif -->
    <div class="bg-yellow-200 rounded-xl shadow-sm p-6 border border-gray-100">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-sm text-gray-600">Tiket Aktif</p>
          <h3 class="text-2xl font-bold text-gray-800">{{ statistics?.active_Tickets ?? 0 }}</h3>
        </div>
        <div class="p-2 bg-yellow-50 rounded-lg">
          <i data-feather="clock" class="w-6 h-6 text-yellow-500"></i>
        </div>
      </div>
      <div class="mt-4 flex items-center text-sm">
        <i :data-feather="statistics?.active_diff >= 0 ? 'trending-up' : 'trending-down'"
           :class="statistics?.active_diff >= 0 ? 'text-green-500' : 'text-red-500'"
           class="w-4 h-4 mr-1"></i>
        <span :class="statistics?.active_diff >= 0 ? 'text-green-500' : 'text-red-500'">
          {{ statistics?.active_diff ?? 0 }}%
        </span>
        <span class="text-gray-500 ml-1">vs bulan lalu</span>
      </div>
    </div>

    <!-- Tiket Selesai -->
    <div class="bg-green-200 rounded-xl shadow-sm p-6 border border-gray-100">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-sm text-gray-600">Selesai</p>
          <h3 class="text-2xl font-bold text-gray-800">{{ statistics?.resolved_Tickets ?? 0 }}</h3>
        </div>
        <div class="p-2 bg-green-50 rounded-lg">
          <i data-feather="check-circle" class="w-6 h-6 text-green-500"></i>
        </div>
      </div>
      <div class="mt-4 flex items-center text-sm">
        <i :data-feather="statistics?.resolved_diff >= 0 ? 'trending-up' : 'trending-down'"
           :class="statistics?.resolved_diff >= 0 ? 'text-green-500' : 'text-red-500'"
           class="w-4 h-4 mr-1"></i>
        <span :class="statistics?.resolved_diff >= 0 ? 'text-green-500' : 'text-red-500'">
          {{ statistics?.resolved_diff ?? 0 }}%
        </span>
        <span class="text-gray-500 ml-1">vs bulan lalu</span>
      </div>
    </div>

    <!-- Rata-rata Waktu -->
    <div class="bg-purple-200 rounded-xl shadow-sm p-6 border border-gray-100">
      <div class="flex justify-between items-center">
        <div>
          <p class="text-sm text-gray-600">Rata-rata Waktu</p>
          <h3 class="text-2xl font-bold text-gray-800">{{ statistics?.avg_Resolution_Time ?? 0 }} Jam</h3>
        </div>
        <div class="p-2 bg-purple-50 rounded-lg">
          <i data-feather="clock" class="w-6 h-6 text-purple-500"></i>
        </div>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Tiket Terbaru -->
    <div class="bg-white border border-gray-100 rounded-xl p-6 shadow-sm lg:col-span-2">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-semibold text-gray-800">Tiket Terbaru</h3>
        <RouterLink
          :to="{ name: 'admin.ticket' }"
          class="text-sm text-blue-600 hover:underline">
          Lihat Semua
        </RouterLink>
      </div>
      <div v-for="ticket in tickets.slice(0, 3)" :key="ticket.id" class="mb-4">
        <h4 class="text-sm font-semibold text-gray-900">{{ ticket.title }}</h4>
        <div class="flex items-center text-xs text-gray-500 space-x-2">
          <span class="font-mono">#TIC-{{ ticket.code }}</span>
          <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-medium">
            {{ ticket.status === 'open' ? 'Open' : ticket.status === 'resolved' ? 'Resolved' : ticket.status }}
          </span>
          <span>{{ DateTime.fromISO(ticket.created_at).toRelative() }}</span>
        </div>
      </div>
    </div>

    <!-- Distribusi Status -->
    <div class="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Distribusi Status</h3>
      <canvas ref="donutCanvas" class="w-full h-48"></canvas>
    </div>
  </div>

  <!-- Chart 7 Hari Terakhir -->
  <div class="bg-white border rounded-sm p-6 shadow-sm mt-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-4">Tiket 7 Hari Terakhir</h3>
    <canvas ref="lineCanvas" class="w-full h-64"></canvas>
  </div>
</template>
