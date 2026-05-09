<template>
  <div class="rounded-lg border border-dashed border-emerald-200 bg-emerald-50/60 p-8 text-center">
    <div class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-lg bg-white text-lg font-black text-leaf-700 shadow-sm">
      +
    </div>
    <p class="font-bold text-slate-800">{{ title }}</p>
    <p class="mt-1 text-sm text-slate-500">{{ description }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'ยังไม่มีข้อมูล' },
  description: { type: String, default: 'เพิ่มข้อมูลรายการแรกเพื่อเริ่มใช้งาน' }
});
</script>
