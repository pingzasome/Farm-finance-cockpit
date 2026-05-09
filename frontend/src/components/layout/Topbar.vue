<template>
  <header class="sticky top-0 z-20 border-b border-white/70 bg-white/78 shadow-sm shadow-emerald-900/5 backdrop-blur-xl">
    <div class="flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4">
        <button class="btn-secondary px-3 py-2 lg:hidden" @click="$emit('toggle')">เมนู</button>
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-leaf-600">Farm finance cockpit</p>
          <h1 class="mt-0.5 text-2xl font-black tracking-normal text-slate-950">{{ title }}</h1>
        </div>
      </div>
      <div class="hidden items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50/80 px-4 py-2 text-sm text-emerald-800 md:flex">
        <span class="h-2 w-2 rounded-full bg-leaf-500" />
        พร้อมบันทึกข้อมูลสวน
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

defineEmits(['toggle']);
const route = useRoute();
const title = computed(() => route.meta.title || 'Orchard Finance');
</script>
