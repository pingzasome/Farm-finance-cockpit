<template>
  <div class="group card relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-900/10">
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-leaf-500 via-emerald-300 to-amber-300" />
    <div class="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-leaf-100/70 blur-2xl transition duration-500 group-hover:scale-125" />
    <div class="relative">
      <p class="text-sm font-semibold text-slate-500">{{ label }}</p>
      <p class="mt-2 text-2xl font-black tracking-normal text-slate-950">{{ value }}</p>
      <p v-if="hint" class="mt-1 text-xs font-medium text-slate-500">{{ hint }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  hint: String
});
</script>
