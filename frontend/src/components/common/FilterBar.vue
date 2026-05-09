<template>
  <form class="card relative overflow-hidden p-4" @submit.prevent="$emit('apply')">
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-leaf-600 via-emerald-300 to-lime-300" />
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-sm font-black text-slate-900">ตัวกรองข้อมูล</h2>
        <p class="text-xs text-slate-500">เลือกมิติที่ต้องการวิเคราะห์</p>
      </div>
      <div class="flex gap-2">
        <button class="btn-secondary" type="button" @click="reset">ล้าง</button>
        <button class="btn-primary" type="submit">กรองข้อมูล</button>
      </div>
    </div>

    <div class="grid gap-3 md:grid-cols-3 xl:grid-cols-6">
      <div>
        <label class="label">ปี</label>
        <input v-model="model.year" class="input" type="number" min="2000" placeholder="2026" />
      </div>
      <div>
        <label class="label">เดือน</label>
        <select v-model="model.month" class="input">
          <option value="">ทั้งหมด</option>
          <option v-for="month in 12" :key="month" :value="month">{{ month }}</option>
        </select>
      </div>
      <div>
        <label class="label">สวน</label>
        <select v-model="model.gardenId" class="input">
          <option value="">ทุกสวน</option>
          <option v-for="garden in gardens" :key="garden._id" :value="garden._id">{{ garden.name }}</option>
        </select>
      </div>
      <div>
        <label class="label">ชนิดผลไม้</label>
        <input v-model="model.fruitType" class="input" list="fruit-types" placeholder="ทั้งหมด" />
        <datalist id="fruit-types">
          <option v-for="fruit in fruitTypes" :key="fruit" :value="fruit" />
        </datalist>
      </div>
      <div>
        <label class="label">หมวดรายจ่าย</label>
        <select v-model="model.category" class="input">
          <option value="">ทั้งหมด</option>
          <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
        </select>
      </div>
      <div>
        <label class="label">ช่วงเวลา</label>
        <select v-model="model.phase" class="input">
          <option value="">ทั้งหมด</option>
          <option v-for="phase in phases" :key="phase" :value="phase">{{ phase }}</option>
        </select>
      </div>
      <div>
        <label class="label">เริ่มวันที่</label>
        <input v-model="model.startDate" class="input" type="date" />
      </div>
      <div>
        <label class="label">ถึงวันที่</label>
        <input v-model="model.endDate" class="input" type="date" />
      </div>
    </div>
  </form>
</template>

<script setup>
const model = defineModel({ type: Object, required: true });
defineProps({
  gardens: { type: Array, default: () => [] }
});
const emit = defineEmits(['apply']);

const categories = ['ปุ๋ย', 'ยา', 'ค่าแรงงาน', 'ค่าไฟ', 'ค่าน้ำ', 'ค่าขนส่ง', 'ค่าอุปกรณ์', 'ค่าซ่อมบำรุง', 'อื่น ๆ'];
const phases = ['ก่อนขาย', 'ระหว่างดูแลสวน', 'ระหว่างเก็บเกี่ยว', 'หลังขายหมด'];
const fruitTypes = ['ทุเรียน', 'มังคุด', 'เงาะ', 'ลองกอง'];

const reset = () => {
  Object.assign(model.value, {
    year: '',
    month: '',
    gardenId: '',
    fruitType: '',
    category: '',
    phase: '',
    startDate: '',
    endDate: ''
  });
  emit('apply');
};
</script>
