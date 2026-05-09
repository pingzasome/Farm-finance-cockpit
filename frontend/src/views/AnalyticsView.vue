<template>
  <div class="space-y-6">
    <FilterBar v-model="filters" :gardens="gardens" @apply="loadData" />
    <div class="stagger-in grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard label="ปีนี้ใช้งบไป" :value="money(summary.totalExpense)" />
      <SummaryCard label="รายรับรวม" :value="money(summary.totalIncome)" />
      <SummaryCard label="กำไร/ขาดทุน" :value="money(summary.netProfit)" />
      <SummaryCard label="ต้นทุนต่อกิโลกรัม" :value="money(summary.costPerKg)" />
      <SummaryCard label="กำไรต่อกิโลกรัม" :value="money(summary.profitPerKg)" />
      <SummaryCard label="สวนกำไรมากสุด" :value="topProfit?.gardenName || '-'" :hint="money(topProfit?.netProfit)" />
      <SummaryCard label="สวนต้นทุนสูงสุด" :value="topCost?.gardenName || '-'" :hint="money(topCost?.totalExpense)" />
      <SummaryCard label="หมวดใช้เงินมากสุด" :value="topCategory?.category || '-'" :hint="money(topCategory?.amount)" />
    </div>
    <div class="flex justify-end"><a class="btn-primary" :href="exportHref">Export สรุป CSV</a></div>
    <div class="stagger-in grid gap-6 xl:grid-cols-2">
      <ChartCard title="เปรียบเทียบรายเดือน" type="bar" :data="monthlyChart" />
      <ChartCard title="วิเคราะห์ตามชนิดผลไม้/สวน" type="bar" :data="gardenChart" />
      <DataTable :columns="gardenColumns" :rows="gardenProfit" />
      <DataTable :columns="fertilizerColumns" :rows="fertilizers" />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { analyticsApi } from '../api/analyticsApi';
import { gardenApi } from '../api/gardenApi';
import ChartCard from '../components/charts/ChartCard.vue';
import FilterBar from '../components/common/FilterBar.vue';
import SummaryCard from '../components/common/SummaryCard.vue';
import DataTable from '../components/tables/DataTable.vue';
import { money, number } from '../utils/formatters';

const filters = reactive({ year: new Date().getFullYear(), month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const gardens = ref([]), summary = ref({}), monthly = ref([]), categories = ref([]), gardenProfit = ref([]), fertilizers = ref([]);
const topProfit = computed(() => gardenProfit.value[0]);
const topCost = computed(() => [...gardenProfit.value].sort((a, b) => b.totalExpense - a.totalExpense)[0]);
const topCategory = computed(() => categories.value[0]);
const exportHref = computed(() => analyticsApi.exportUrl({ ...filters, type: 'profit' }));
const monthlyChart = computed(() => ({ labels: monthly.value.map((m) => m.label), datasets: [
  { label: 'รายรับ', data: monthly.value.map((m) => m.income), backgroundColor: '#2f9e58' },
  { label: 'รายจ่าย', data: monthly.value.map((m) => m.expense), backgroundColor: '#ef4444' },
  { label: 'กำไร', data: monthly.value.map((m) => m.profit), backgroundColor: '#0ea5e9' }
] }));
const gardenChart = computed(() => ({ labels: gardenProfit.value.map((g) => `${g.gardenName} (${g.fruitType})`), datasets: [{ label: 'กำไร', data: gardenProfit.value.map((g) => g.netProfit), backgroundColor: '#2f9e58' }] }));
const gardenColumns = [
  { label: 'สวน', key: 'gardenName' }, { label: 'ผลไม้', key: 'fruitType' }, { label: 'รายรับ', format: (r) => money(r.totalIncome) },
  { label: 'รายจ่าย', format: (r) => money(r.totalExpense) }, { label: 'กำไร', format: (r) => money(r.netProfit) }, { label: 'ต้นทุน/กก.', format: (r) => money(r.costPerKg) }
];
const fertilizerColumns = [
  { label: 'สูตรปุ๋ย', key: 'formula' }, { label: 'จำนวนกระสอบ', format: (r) => number(r.totalBags) }, { label: 'จำนวนเงิน', format: (r) => money(r.totalAmount) }, { label: 'จำนวนรายการ', key: 'count' }
];
const loadData = async () => {
  const params = { ...filters };
  const [s, m, c, g, f] = await Promise.all([analyticsApi.summary(params), analyticsApi.monthly(params), analyticsApi.categoryExpenses(params), analyticsApi.gardenProfit(params), analyticsApi.fertilizer(params)]);
  summary.value = s.data; monthly.value = m.data; categories.value = c.data; gardenProfit.value = g.data; fertilizers.value = f.data;
};
onMounted(async () => { gardens.value = (await gardenApi.list()).data; loadData(); });
</script>
