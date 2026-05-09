<template>
  <div class="card overflow-hidden">
    <div v-if="loading" class="relative overflow-hidden p-6 text-sm font-medium text-slate-500">
      <div class="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-leaf-100/70 to-transparent" />
      กำลังโหลดข้อมูล...
    </div>
    <EmptyState v-else-if="!rows.length" class="m-4" />
    <div v-else class="overflow-x-auto">
      <table class="min-w-full divide-y divide-slate-200/70 text-sm">
        <thead class="bg-slate-900 text-left text-xs uppercase tracking-wide text-emerald-50">
          <tr>
            <th v-for="column in columns" :key="column.key || column.label" class="px-4 py-3.5 font-bold">{{ column.label }}</th>
            <th v-if="$slots.actions" class="px-4 py-3.5 text-right font-bold">จัดการ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 bg-white">
          <tr
            v-for="(row, index) in rows"
            :key="row._id"
            class="transition duration-200 hover:bg-leaf-50/80"
            :style="{ animationDelay: `${Math.min(index * 28, 220)}ms` }"
            style="animation: rise-in 420ms ease both;"
          >
            <td v-for="column in columns" :key="column.key || column.label" class="whitespace-nowrap px-4 py-3.5 text-slate-700">
              {{ column.format ? column.format(row) : row[column.key] }}
            </td>
            <td v-if="$slots.actions" class="whitespace-nowrap px-4 py-3.5 text-right">
              <slot name="actions" :row="row" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import EmptyState from '../common/EmptyState.vue';

defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, default: () => [] },
  loading: Boolean
});
</script>
