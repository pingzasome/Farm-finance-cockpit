<template>
  <div class="grid gap-6 xl:grid-cols-[360px_1fr]">
    <form class="card space-y-4 p-5" @submit.prevent="save">
      <h2 class="font-bold">{{ form._id ? 'แก้ไขรอบการผลิต' : 'เพิ่มรอบการผลิต' }}</h2>
      <div><label class="label">ชื่อรอบ</label><input v-model.trim="form.name" required class="input" /></div>
      <div><label class="label">สวน</label><select v-model="form.gardenId" required class="input"><option value="">เลือกสวน</option><option v-for="garden in gardens" :key="garden._id" :value="garden._id">{{ garden.name }}</option></select></div>
      <div><label class="label">วันที่เริ่มต้น</label><input v-model="form.startDate" required type="date" class="input" /></div>
      <div><label class="label">วันที่สิ้นสุด</label><input v-model="form.endDate" type="date" class="input" /></div>
      <div><label class="label">สถานะ</label><select v-model="form.status" class="input"><option v-for="status in statuses" :key="status" :value="status">{{ status }}</option></select></div>
      <div><label class="label">หมายเหตุ</label><textarea v-model.trim="form.note" class="input" rows="3" /></div>
      <div class="flex gap-2"><button class="btn-primary">บันทึก</button><button class="btn-secondary" type="button" @click="reset">ยกเลิก</button></div>
    </form>
    <div class="space-y-4">
      <FilterBar v-model="filters" :gardens="gardens" @apply="loadData" />
      <DataTable :columns="columns" :rows="seasons" :loading="loading">
        <template #actions="{ row }"><button class="btn-secondary mr-2" @click="edit(row)">แก้ไข</button><button class="btn-danger" @click="selected = row">ลบ</button></template>
      </DataTable>
    </div>
    <ConfirmModal :open="!!selected" @cancel="selected = null" @confirm="remove" />
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { gardenApi } from '../api/gardenApi';
import { seasonApi } from '../api/seasonApi';
import ConfirmModal from '../components/common/ConfirmModal.vue';
import FilterBar from '../components/common/FilterBar.vue';
import DataTable from '../components/tables/DataTable.vue';
import { date, toInputDate } from '../utils/formatters';
import { useToastStore } from '../stores/toastStore';

const toast = useToastStore();
const gardens = ref([]), seasons = ref([]), selected = ref(null), loading = ref(false);
const filters = reactive({ year: '', month: '', gardenId: '', fruitType: '', category: '', phase: '', startDate: '', endDate: '' });
const form = reactive({ _id: '', name: '', gardenId: '', startDate: '', endDate: '', status: 'planning', note: '' });
const statuses = ['planning', 'growing', 'harvesting', 'sold', 'closed'];
const columns = [
  { label: 'ชื่อรอบ', key: 'name' },
  { label: 'สวน', format: (row) => row.gardenId?.name || '-' },
  { label: 'เริ่มต้น', format: (row) => date(row.startDate) },
  { label: 'สิ้นสุด', format: (row) => date(row.endDate) },
  { label: 'สถานะ', key: 'status' }
];
const reset = () => Object.assign(form, { _id: '', name: '', gardenId: '', startDate: '', endDate: '', status: 'planning', note: '' });
const edit = (row) => Object.assign(form, { ...row, gardenId: row.gardenId?._id || row.gardenId, startDate: toInputDate(row.startDate), endDate: toInputDate(row.endDate) });
const save = async () => {
  try {
    const { _id, createdAt, updatedAt, __v, ...payload } = { ...form };
    payload.gardenId = payload.gardenId?._id || payload.gardenId;
    if (_id) await seasonApi.update(_id, payload); else await seasonApi.create(payload);
    toast.show('บันทึกรอบการผลิตสำเร็จ'); reset(); loadData();
  } catch (error) {
    toast.show(error.response?.data?.message || 'บันทึกรอบการผลิตไม่สำเร็จ', 'error');
  }
};
const remove = async () => { await seasonApi.remove(selected.value._id); selected.value = null; toast.show('ลบรอบการผลิตสำเร็จ'); loadData(); };
const loadData = async () => { loading.value = true; seasons.value = (await seasonApi.list(filters)).data; loading.value = false; };
onMounted(async () => { gardens.value = (await gardenApi.list()).data; loadData(); });
</script>
