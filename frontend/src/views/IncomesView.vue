<template>
  <div class="grid gap-6 xl:grid-cols-[390px_1fr]">
    <form class="card space-y-4 p-5" @submit.prevent="save">
      <h2 class="font-bold">{{ form._id ? 'แก้ไขรายรับ' : 'เพิ่มรายรับ' }}</h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        <div><label class="label">สวน</label><select v-model="form.gardenId" required class="input" @change="syncFruit"><option value="">เลือกสวน</option><option v-for="garden in gardens" :key="garden._id" :value="garden._id">{{ garden.name }}</option></select></div>
        <div><label class="label">รอบการผลิต</label><select v-model="form.seasonId" required class="input"><option value="">เลือกรอบ</option><option v-for="season in filteredSeasons" :key="season._id" :value="season._id">{{ season.name }}</option></select></div>
        <div><label class="label">วันที่ขาย</label><input v-model="form.date" required type="date" class="input" /></div>
        <div><label class="label">ประเภทผลไม้</label><input v-model.trim="form.fruitType" required class="input" /></div>
        <div><label class="label">จำนวนกิโลกรัม</label><input v-model.number="form.quantityKg" required min="0" type="number" class="input" /></div>
        <div><label class="label">ราคาต่อกิโลกรัม</label><input v-model.number="form.pricePerKg" required min="0" type="number" class="input" /></div>
        <div><label class="label">ยอดขายรวม</label><input :value="money(totalAmount)" disabled class="input bg-slate-100" /></div>
        <div><label class="label">ผู้ซื้อ/ตลาด</label><input v-model.trim="form.buyer" class="input" /></div>
        <div><label class="label">ช่องทางการขาย</label><input v-model.trim="form.salesChannel" class="input" /></div>
      </div>
      <div><label class="label">หมายเหตุ</label><textarea v-model.trim="form.note" class="input" rows="3" /></div>
      <div class="flex gap-2"><button class="btn-primary">บันทึก</button><button class="btn-secondary" type="button" @click="reset">ยกเลิก</button></div>
    </form>
    <div class="space-y-4">
      <FilterBar v-model="filters" :gardens="gardens" @apply="loadData" />
      <DataTable :columns="columns" :rows="incomes" :loading="loading">
        <template #actions="{ row }"><button class="btn-secondary mr-2" @click="edit(row)">แก้ไข</button><button class="btn-danger" @click="selected = row">ลบ</button></template>
      </DataTable>
    </div>
    <ConfirmModal :open="!!selected" @cancel="selected = null" @confirm="remove" />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { gardenApi } from '../api/gardenApi';
import { incomeApi } from '../api/incomeApi';
import { seasonApi } from '../api/seasonApi';
import ConfirmModal from '../components/common/ConfirmModal.vue';
import FilterBar from '../components/common/FilterBar.vue';
import DataTable from '../components/tables/DataTable.vue';
import { date, money, number, toInputDate } from '../utils/formatters';
import { useToastStore } from '../stores/toastStore';

const toast = useToastStore();
const gardens = ref([]), seasons = ref([]), incomes = ref([]), selected = ref(null), loading = ref(false);
const filters = reactive({ year: '', month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const form = reactive({ _id: '', gardenId: '', seasonId: '', date: '', fruitType: '', quantityKg: 0, pricePerKg: 0, buyer: '', salesChannel: '', note: '' });
const totalAmount = computed(() => Number(form.quantityKg || 0) * Number(form.pricePerKg || 0));
const filteredSeasons = computed(() => seasons.value.filter((item) => !form.gardenId || (item.gardenId?._id || item.gardenId) === form.gardenId));
const columns = [
  { label: 'วันที่', format: (row) => date(row.date) },
  { label: 'สวน', format: (row) => row.gardenId?.name || '-' },
  { label: 'ผลไม้', key: 'fruitType' },
  { label: 'กก.', format: (row) => number(row.quantityKg) },
  { label: 'ราคา/กก.', format: (row) => money(row.pricePerKg) },
  { label: 'ยอดขาย', format: (row) => money(row.totalAmount) },
  { label: 'ผู้ซื้อ', key: 'buyer' }
];
const syncFruit = () => { const garden = gardens.value.find((item) => item._id === form.gardenId); if (garden) form.fruitType = garden.fruitType; };
const reset = () => Object.assign(form, { _id: '', gardenId: '', seasonId: '', date: '', fruitType: '', quantityKg: 0, pricePerKg: 0, buyer: '', salesChannel: '', note: '' });
const edit = (row) => Object.assign(form, { ...row, gardenId: row.gardenId?._id || row.gardenId, seasonId: row.seasonId?._id || row.seasonId, date: toInputDate(row.date) });
const save = async () => {
  try {
    const { _id, totalAmount: ignoredTotal, createdAt, updatedAt, __v, ...payload } = { ...form };
    payload.gardenId = payload.gardenId?._id || payload.gardenId;
    payload.seasonId = payload.seasonId?._id || payload.seasonId;
    if (_id) await incomeApi.update(_id, payload); else await incomeApi.create(payload);
    toast.show('บันทึกรายรับสำเร็จ'); reset(); loadData();
  } catch (error) {
    toast.show(error.response?.data?.message || 'บันทึกรายรับไม่สำเร็จ', 'error');
  }
};
const remove = async () => { await incomeApi.remove(selected.value._id); selected.value = null; toast.show('ลบรายรับสำเร็จ'); loadData(); };
const loadData = async () => { loading.value = true; incomes.value = (await incomeApi.list(filters)).data; loading.value = false; };
onMounted(async () => { [gardens.value, seasons.value] = await Promise.all([gardenApi.list().then((r) => r.data), seasonApi.list().then((r) => r.data)]); loadData(); });
</script>
