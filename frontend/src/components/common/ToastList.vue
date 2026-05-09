<template>
  <div class="fixed right-4 top-4 z-50 w-[min(92vw,360px)] space-y-2">
    <TransitionGroup name="toast">
      <div
        v-for="item in toast.items"
        :key="item.id"
        class="overflow-hidden rounded-lg border px-4 py-3 text-sm font-semibold shadow-2xl backdrop-blur"
        :class="item.type === 'error'
          ? 'border-red-200 bg-red-600/95 text-white shadow-red-900/20'
          : 'border-emerald-200 bg-emerald-700/95 text-white shadow-emerald-900/20'"
      >
        <div class="flex items-start gap-3">
          <span class="mt-1 h-2 w-2 rounded-full bg-white/90" />
          <span>{{ item.message }}</span>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { useToastStore } from '../../stores/toastStore';

const toast = useToastStore();
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(18px) scale(0.98);
}
</style>
