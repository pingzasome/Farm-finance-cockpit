<template>
  <Transition name="modal">
    <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <div class="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-2xl shadow-slate-950/25">
        <div class="h-1 bg-gradient-to-r from-red-500 via-amber-300 to-leaf-500" />
        <div class="p-6">
          <h2 class="text-lg font-black text-slate-950">{{ title }}</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ message }}</p>
          <div class="mt-6 flex justify-end gap-3">
            <button class="btn-secondary" @click="$emit('cancel')">ยกเลิก</button>
            <button class="btn-danger" @click="$emit('confirm')">ลบข้อมูล</button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  open: Boolean,
  title: { type: String, default: 'ยืนยันการลบ' },
  message: { type: String, default: 'ต้องการลบข้อมูลนี้ใช่หรือไม่' }
});
defineEmits(['confirm', 'cancel']);
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 180ms ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 220ms ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: translateY(10px) scale(0.98);
}
</style>
