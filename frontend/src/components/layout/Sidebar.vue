<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 w-72 border-r border-emerald-900/20 bg-emerald-950 text-white shadow-2xl transition duration-300 lg:static lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="relative overflow-hidden border-b border-white/10 px-5 py-5">
      <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-leaf-500/35 via-emerald-400/10 to-transparent" />
      <div class="relative flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="grid h-11 w-11 place-items-center rounded-lg bg-white text-lg font-black text-leaf-700 shadow-lg shadow-emerald-950/30">
            OF
          </div>
          <div>
            <p class="text-lg font-bold leading-tight">Orchard Finance</p>
            <p class="text-xs text-emerald-100/75">บัญชีสวนผลไม้</p>
          </div>
        </div>
        <button class="rounded-md p-2 text-emerald-50/80 hover:bg-white/10 lg:hidden" @click="$emit('close')">ปิด</button>
      </div>
    </div>

    <nav class="space-y-1.5 p-4">
      <RouterLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="group flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-emerald-50/80 transition duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white"
        active-class="bg-white text-emerald-950 shadow-lg shadow-black/15"
        @click="$emit('close')"
      >
        <span class="grid h-8 w-8 place-items-center rounded-md bg-white/10 text-sm transition group-hover:bg-white/20">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <div class="mx-4 mt-4 rounded-lg border border-white/10 bg-white/5 p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-emerald-100/60">สถานะระบบ</p>
      <div class="mt-3 flex items-center gap-2 text-sm text-emerald-50">
        <span class="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.8)]" />
        เชื่อมต่อฐานข้อมูล Cloud
      </div>
    </div>
  </aside>
  <div v-if="open" class="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden" @click="$emit('close')" />
</template>

<script setup>
defineProps({ open: Boolean });
defineEmits(['close']);

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: '▦' },
  { to: '/gardens', label: 'สวนผลไม้', icon: '⌂' },
  { to: '/seasons', label: 'รอบการผลิต', icon: '◷' },
  { to: '/incomes', label: 'รายรับ', icon: '+' },
  { to: '/expenses', label: 'รายจ่าย', icon: '-' },
  { to: '/analytics', label: 'วิเคราะห์', icon: '◈' },
  { to: '/export', label: 'Export', icon: '⇩' }
];
</script>
