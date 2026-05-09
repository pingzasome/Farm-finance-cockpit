<template>
  <div class="space-y-6">
    <FilterBar v-model="filters" :gardens="gardens" @apply="loadData" />
    <div class="stagger-in grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
      <SummaryCard label="รายรับรวม" :value="money(summary.totalIncome)" />
      <SummaryCard label="รายจ่ายรวม" :value="money(summary.totalExpense)" />
      <SummaryCard label="กำไรสุทธิ" :value="money(summary.netProfit)" />
      <SummaryCard label="จำนวนสวน" :value="summary.gardenCount || 0" />
      <SummaryCard label="ต้นทุนเฉลี่ย/สวน" :value="money(summary.averageCostPerGarden)" />
      <SummaryCard label="กำไรเฉลี่ย/สวน" :value="money(summary.averageProfitPerGarden)" />
    </div>
    <div class="stagger-in grid gap-6 xl:grid-cols-2">
      <ChartCard title="รายรับรายจ่ายรายเดือน" type="bar" :data="incomeExpenseChart" />
      <ChartCard title="กำไรสุทธิรายเดือน" type="line" :data="profitChart" />
      <ChartCard title="รายจ่ายตามหมวดหมู่" type="pie" :data="categoryChart" />
      <ChartCard title="กำไรแต่ละสวน" type="bar" :data="gardenChart" />
    </div>
    <DataTable :columns="latestColumns" :rows="latestRows" :loading="loading" />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { analyticsApi } from '../api/analyticsApi';
import { expenseApi } from '../api/expenseApi';
import { gardenApi } from '../api/gardenApi';
import { incomeApi } from '../api/incomeApi';
import ChartCard from '../components/charts/ChartCard.vue';
import FilterBar from '../components/common/FilterBar.vue';
import SummaryCard from '../components/common/SummaryCard.vue';
import DataTable from '../components/tables/DataTable.vue';
import { date, money } from '../utils/formatters';

const filters = reactive({ year: new Date().getFullYear(), month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const gardens = ref([]);
const summary = ref({});
const monthly = ref([]);
const categories = ref([]);
const gardenProfit = ref([]);
const latestRows = ref([]);
const loading = ref(false);

const latestColumns = [
  { label: 'วันที่', format: (row) => date(row.date) },
  { label: 'ประเภท', key: 'type' },
  { label: 'สวน', format: (row) => row.gardenId?.name || '-' },
  { label: 'รายการ', key: 'description' },
  { label: 'จำนวนเงิน', format: (row) => money(row.amount) }
];

const colors = ['#2f9e58', '#eab308', '#0ea5e9', '#ef4444', '#8b5cf6', '#14b8a6', '#f97316', '#64748b'];

const incomeExpenseChart = computed(() => ({
  labels: monthly.value.map((item) => item.label),
  datasets: [
    { label: 'รายรับ', data: monthly.value.map((item) => item.income), backgroundColor: '#2f9e58' },
    { label: 'รายจ่าย', data: monthly.value.map((item) => item.expense), backgroundColor: '#ef4444' }
  ]
}));
const profitChart = computed(() => ({
  labels: monthly.value.map((item) => item.label),
  datasets: [{ label: 'กำไรสุทธิ', data: monthly.value.map((item) => item.profit), borderColor: '#237c43', backgroundColor: '#def7e4' }]
}));
const categoryChart = computed(() => ({
  labels: categories.value.map((item) => item.category),
  datasets: [{ data: categories.value.map((item) => item.amount), backgroundColor: colors }]
}));
const gardenChart = computed(() => ({
  labels: gardenProfit.value.map((item) => item.gardenName),
  datasets: [{ label: 'กำไรสุทธิ', data: gardenProfit.value.map((item) => item.netProfit), backgroundColor: '#2f9e58' }]
}));

const loadData = async () => {
  loading.value = true;
  const params = { ...filters };
  const [gardenRes, summaryRes, monthlyRes, categoryRes, profitRes, incomeRes, expenseRes] = await Promise.all([
    gardenApi.list(),
    analyticsApi.summary(params),
    analyticsApi.monthly(params),
    analyticsApi.categoryExpenses(params),
    analyticsApi.gardenProfit(params),
    incomeApi.list(params),
    expenseApi.list(params)
  ]);
  gardens.value = gardenRes.data;
  summary.value = summaryRes.data;
  monthly.value = monthlyRes.data;
  categories.value = categoryRes.data;
  gardenProfit.value = profitRes.data;
  latestRows.value = [
    ...incomeRes.data.map((item) => ({ ...item, type: 'รายรับ', description: item.buyer || item.salesChannel, amount: item.totalAmount })),
    ...expenseRes.data.map((item) => ({ ...item, type: 'รายจ่าย' }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
  loading.value = false;
};

onMounted(loadData);
</script>
