<template>
  <form class="card mx-auto max-w-3xl space-y-5 p-6" @submit.prevent="save">
    <div class="grid gap-4 md:grid-cols-2">
      <div><label class="label">ชื่อสวน</label><input v-model.trim="form.name" required class="input" /></div>
      <div><label class="label">ประเภทผลไม้</label><input v-model.trim="form.fruitType" required class="input" list="fruits" /></div>
      <div><label class="label">พื้นที่ไร่</label><input v-model.number="form.areaRai" required min="0" step="0.01" type="number" class="input" /></div>
      <div><label class="label">จำนวนต้น</label><input v-model.number="form.treeCount" required min="0" type="number" class="input" /></div>
      <div><label class="label">ที่ตั้ง</label><input v-model.trim="form.location" class="input" /></div>
      <div><label class="label">สถานะ</label><select v-model="form.status" class="input"><option value="active">เปิดใช้งาน</option><option value="inactive">ปิดใช้งาน</option></select></div>
      <div class="md:col-span-2"><label class="label">รายละเอียดเพิ่มเติม</label><textarea v-model.trim="form.description" class="input" rows="4" /></div>
    </div>
    <datalist id="fruits"><option value="ทุเรียน" /><option value="มังคุด" /><option value="เงาะ" /><option value="ลองกอง" /></datalist>
    <div class="flex justify-end gap-3"><RouterLink class="btn-secondary" to="/gardens">ยกเลิก</RouterLink><button class="btn-primary">บันทึก</button></div>
  </form>
</template>

<script setup>
import { onMounted, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { gardenApi } from '../api/gardenApi';
import { useToastStore } from '../stores/toastStore';

const route = useRoute();
const router = useRouter();
const toast = useToastStore();
const form = reactive({ name: '', fruitType: '', areaRai: 0, treeCount: 0, location: '', description: '', status: 'active' });
const save = async () => {
  if (route.params.id) await gardenApi.update(route.params.id, form);
  else await gardenApi.create(form);
  toast.show('บันทึกข้อมูลสวนสำเร็จ');
  router.push('/gardens');
};
onMounted(async () => {
  if (route.params.id) Object.assign(form, (await gardenApi.get(route.params.id)).data);
});
</script>
