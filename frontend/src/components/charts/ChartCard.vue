<template>
  <div class="card group relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-900/10">
    <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-leaf-400 to-transparent" />
    <div class="mb-4 flex items-center justify-between">
      <div>
        <p class="text-xs font-bold uppercase tracking-wide text-leaf-600">Chart</p>
        <h2 class="text-base font-black text-slate-950">{{ title }}</h2>
      </div>
      <span class="rounded-md bg-leaf-50 px-2.5 py-1 text-xs font-bold text-leaf-700">{{ chartLabel }}</span>
    </div>
    <div class="h-72 rounded-lg bg-gradient-to-b from-slate-50 to-white p-2">
      <Bar v-if="type === 'bar'" :data="data" :options="options" />
      <Line v-else-if="type === 'line'" :data="data" :options="options" />
      <Pie v-else :data="data" :options="options" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from 'chart.js';
import { Bar, Line, Pie } from 'vue-chartjs';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend);

const props = defineProps({
  title: String,
  type: { type: String, default: 'bar' },
  data: { type: Object, required: true }
});

const chartLabel = computed(() => ({ bar: 'Bar', line: 'Line', pie: 'Pie' }[props.type] || 'Chart'));

const options = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 900,
    easing: 'easeOutQuart'
  },
  interaction: {
    intersect: false,
    mode: 'index'
  },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
        boxWidth: 8,
        padding: 18
      }
    },
    tooltip: {
      backgroundColor: '#0f172a',
      padding: 12,
      cornerRadius: 8
    }
  },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: 'rgba(148, 163, 184, 0.18)' } }
  }
};
</script>
