<template>
  <div class="min-h-screen lg:flex">
    <Sidebar :open="sidebarOpen" @close="sidebarOpen = false" />
    <div class="min-w-0 flex-1">
      <Topbar @toggle="sidebarOpen = true" />
      <main class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <RouterView v-slot="{ Component }">
          <Transition name="route-fade" mode="out-in">
            <component :is="Component" class="animate-page" />
          </Transition>
        </RouterView>
      </main>
    </div>
    <ToastList />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Sidebar from './Sidebar.vue';
import Topbar from './Topbar.vue';
import ToastList from '../common/ToastList.vue';

const sidebarOpen = ref(false);
</script>

<style scoped>
.route-fade-enter-active,
.route-fade-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.route-fade-enter-from,
.route-fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>
