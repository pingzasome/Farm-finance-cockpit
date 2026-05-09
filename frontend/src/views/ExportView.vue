<template>
  <div class="space-y-6">
    <FilterBar v-model="filters" :gardens="gardens" @apply="noop" />
    <div class="grid gap-4 md:grid-cols-3">
      <a class="card p-6 hover:border-leaf-500" :href="url('incomes')">
        <h2 class="text-lg font-bold text-slate-900">Export รายรับ</h2>
        <p class="mt-2 text-sm text-slate-500">ดาวน์โหลดข้อมูลการขายผลผลิตตาม Filter</p>
        <span class="btn-primary mt-5">ดาวน์โหลด CSV</span>
      </a>
      <a class="card p-6 hover:border-leaf-500" :href="url('expenses')">
        <h2 class="text-lg font-bold text-slate-900">Export รายจ่าย</h2>
        <p class="mt-2 text-sm text-slate-500">ดาวน์โหลดต้นทุนและค่าใช้จ่ายทั้งหมด</p>
        <span class="btn-primary mt-5">ดาวน์โหลด CSV</span>
      </a>
      <a class="card p-6 hover:border-leaf-500" :href="url('profit')">
        <h2 class="text-lg font-bold text-slate-900">Export กำไรขาดทุน</h2>
        <p class="mt-2 text-sm text-slate-500">สรุปรายรับ รายจ่าย และกำไรสุทธิ</p>
        <span class="btn-primary mt-5">ดาวน์โหลด CSV</span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { analyticsApi } from '../api/analyticsApi';
import { gardenApi } from '../api/gardenApi';
import FilterBar from '../components/common/FilterBar.vue';

const gardens = ref([]);
const filters = reactive({ year: new Date().getFullYear(), month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const url = (type) => analyticsApi.exportUrl({ ...filters, type });
const noop = () => {};
onMounted(async () => { gardens.value = (await gardenApi.list()).data; });
</script>
