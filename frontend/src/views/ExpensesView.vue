<template>
  <div class="grid gap-6 xl:grid-cols-[410px_1fr]">
    <form class="card space-y-4 p-5" @submit.prevent="save">
      <h2 class="font-bold">{{ form._id ? 'แก้ไขรายจ่าย' : 'เพิ่มรายจ่าย' }}</h2>
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        <div><label class="label">สวน</label><select v-model="form.gardenId" required class="input"><option value="">เลือกสวน</option><option v-for="garden in gardens" :key="garden._id" :value="garden._id">{{ garden.name }}</option></select></div>
        <div><label class="label">รอบการผลิต</label><select v-model="form.seasonId" required class="input"><option value="">เลือกรอบ</option><option v-for="season in filteredSeasons" :key="season._id" :value="season._id">{{ season.name }}</option></select></div>
        <div><label class="label">วันที่จ่าย</label><input v-model="form.date" required type="date" class="input" /></div>
        <div><label class="label">หมวดหมู่</label><select v-model="form.category" required class="input"><option v-for="item in categories" :key="item" :value="item">{{ item }}</option></select></div>
        <div><label class="label">ช่วงรายจ่าย</label><select v-model="form.phase" required class="input"><option v-for="item in phases" :key="item" :value="item">{{ item }}</option></select></div>
        <div><label class="label">รายละเอียด</label><input v-model.trim="form.description" required class="input" /></div>
        <div><label class="label">จำนวนเงิน</label><input v-model.number="form.amount" :disabled="form.category === 'ปุ๋ย'" min="0" type="number" class="input" /></div>
        <div><label class="label">จำนวนหน่วย</label><input v-model.number="form.quantity" min="0" type="number" class="input" /></div>
        <div><label class="label">หน่วย</label><input v-model.trim="form.unit" class="input" placeholder="กระสอบ, ลิตร, วัน" /></div>
      </div>
      <div v-if="form.category === 'ปุ๋ย'" class="grid gap-3 rounded-lg bg-leaf-50 p-4 sm:grid-cols-2 xl:grid-cols-1">
        <div><label class="label">สูตรปุ๋ย</label><input v-model.trim="form.fertilizerFormula" required class="input" placeholder="15-15-15" /></div>
        <div><label class="label">ยี่ห้อ</label><input v-model.trim="form.fertilizerBrand" class="input" /></div>
        <div><label class="label">จำนวนกระสอบ</label><input v-model.number="form.fertilizerBags" min="0" type="number" class="input" /></div>
        <div><label class="label">ราคาต่อกระสอบ</label><input v-model.number="form.pricePerBag" min="0" type="number" class="input" /></div>
        <p class="text-sm font-semibold text-leaf-700">ยอดปุ๋ยรวม {{ money(fertilizerAmount) }}</p>
      </div>
      <div><label class="label">ผู้รับเงิน/ร้านค้า</label><input v-model.trim="form.vendor" class="input" /></div>
      <div><label class="label">หมายเหตุ</label><textarea v-model.trim="form.note" class="input" rows="3" /></div>
      <div class="flex gap-2"><button class="btn-primary">บันทึก</button><button class="btn-secondary" type="button" @click="reset">ยกเลิก</button></div>
    </form>
    <div class="space-y-4">
      <FilterBar v-model="filters" :gardens="gardens" @apply="loadData" />
      <DataTable :columns="columns" :rows="expenses" :loading="loading">
        <template #actions="{ row }"><button class="btn-secondary mr-2" @click="edit(row)">แก้ไข</button><button class="btn-danger" @click="selected = row">ลบ</button></template>
      </DataTable>
    </div>
    <ConfirmModal :open="!!selected" @cancel="selected = null" @confirm="remove" />
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { expenseApi } from '../api/expenseApi';
import { gardenApi } from '../api/gardenApi';
import { seasonApi } from '../api/seasonApi';
import ConfirmModal from '../components/common/ConfirmModal.vue';
import FilterBar from '../components/common/FilterBar.vue';
import DataTable from '../components/tables/DataTable.vue';
import { date, money, toInputDate } from '../utils/formatters';
import { useToastStore } from '../stores/toastStore';

const toast = useToastStore();
const gardens = ref([]), seasons = ref([]), expenses = ref([]), selected = ref(null), loading = ref(false);
const categories = ['ปุ๋ย', 'ยา', 'ค่าแรงงาน', 'ค่าไฟ', 'ค่าน้ำ', 'ค่าขนส่ง', 'ค่าอุปกรณ์', 'ค่าซ่อมบำรุง', 'อื่น ๆ'];
const phases = ['ก่อนขาย', 'ระหว่างดูแลสวน', 'ระหว่างเก็บเกี่ยว', 'หลังขายหมด'];
const filters = reactive({ year: '', month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const form = reactive({ _id: '', gardenId: '', seasonId: '', date: '', category: 'ปุ๋ย', phase: 'ระหว่างดูแลสวน', description: '', amount: 0, quantity: 0, unit: '', fertilizerFormula: '', fertilizerBrand: '', fertilizerBags: 0, pricePerBag: 0, vendor: '', note: '' });
const fertilizerAmount = computed(() => Number(form.fertilizerBags || 0) * Number(form.pricePerBag || 0));
const filteredSeasons = computed(() => seasons.value.filter((item) => !form.gardenId || (item.gardenId?._id || item.gardenId) === form.gardenId));
const columns = [
  { label: 'วันที่', format: (row) => date(row.date) },
  { label: 'สวน', format: (row) => row.gardenId?.name || '-' },
  { label: 'หมวดหมู่', key: 'category' },
  { label: 'ช่วงเวลา', key: 'phase' },
  { label: 'รายการ', key: 'description' },
  { label: 'จำนวนเงิน', format: (row) => money(row.amount) },
  { label: 'ร้านค้า', key: 'vendor' }
];
const reset = () => Object.assign(form, { _id: '', gardenId: '', seasonId: '', date: '', category: 'ปุ๋ย', phase: 'ระหว่างดูแลสวน', description: '', amount: 0, quantity: 0, unit: '', fertilizerFormula: '', fertilizerBrand: '', fertilizerBags: 0, pricePerBag: 0, vendor: '', note: '' });
const edit = (row) => Object.assign(form, { ...row, gardenId: row.gardenId?._id || row.gardenId, seasonId: row.seasonId?._id || row.seasonId, date: toInputDate(row.date) });
const save = async () => {
  try {
    const { _id, createdAt, updatedAt, __v, ...cleanForm } = { ...form };
    const payload = { ...cleanForm, amount: form.category === 'ปุ๋ย' ? fertilizerAmount.value : form.amount };
    payload.gardenId = payload.gardenId?._id || payload.gardenId;
    payload.seasonId = payload.seasonId?._id || payload.seasonId;
    if (_id) await expenseApi.update(_id, payload); else await expenseApi.create(payload);
    toast.show('บันทึกรายจ่ายสำเร็จ'); reset(); loadData();
  } catch (error) {
    toast.show(error.response?.data?.message || 'บันทึกรายจ่ายไม่สำเร็จ', 'error');
  }
};
const remove = async () => { await expenseApi.remove(selected.value._id); selected.value = null; toast.show('ลบรายจ่ายสำเร็จ'); loadData(); };
const loadData = async () => { loading.value = true; expenses.value = (await expenseApi.list(filters)).data; loading.value = false; };
onMounted(async () => { [gardens.value, seasons.value] = await Promise.all([gardenApi.list().then((r) => r.data), seasonApi.list().then((r) => r.data)]); loadData(); });
</script>
