<template>
  <div class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <input v-model="filters.fruitType" class="input max-w-xs" placeholder="กรองชนิดผลไม้" @input="loadData" />
      <RouterLink class="btn-primary" to="/gardens/create">เพิ่มสวน</RouterLink>
    </div>
    <DataTable :columns="columns" :rows="gardens" :loading="loading">
      <template #actions="{ row }">
        <RouterLink class="btn-secondary mr-2" :to="`/gardens/${row._id}/edit`">แก้ไข</RouterLink>
        <button class="btn-danger" @click="askDelete(row)">ลบ</button>
      </template>
    </DataTable>
    <ConfirmModal :open="!!selected" :message="`ต้องการลบ ${selected?.name || ''} ใช่หรือไม่`" @cancel="selected = null" @confirm="remove" />
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { gardenApi } from '../api/gardenApi';
import ConfirmModal from '../components/common/ConfirmModal.vue';
import DataTable from '../components/tables/DataTable.vue';
import { number } from '../utils/formatters';
import { useToastStore } from '../stores/toastStore';

const toast = useToastStore();
const gardens = ref([]);
const loading = ref(false);
const selected = ref(null);
const filters = reactive({ fruitType: '' });
const columns = [
  { label: 'ชื่อสวน', key: 'name' },
  { label: 'ชนิดผลไม้', key: 'fruitType' },
  { label: 'พื้นที่ไร่', format: (row) => number(row.areaRai, 2) },
  { label: 'จำนวนต้น', format: (row) => number(row.treeCount) },
  { label: 'ที่ตั้ง', key: 'location' },
  { label: 'สถานะ', format: (row) => row.status === 'active' ? 'เปิดใช้งาน' : 'ปิดใช้งาน' }
];
const loadData = async () => {
  loading.value = true;
  gardens.value = (await gardenApi.list(filters)).data;
  loading.value = false;
};
const askDelete = (row) => { selected.value = row; };
const remove = async () => {
  await gardenApi.remove(selected.value._id);
  selected.value = null;
  toast.show('ลบสวนสำเร็จ');
  loadData();
};
onMounted(loadData);
</script>
