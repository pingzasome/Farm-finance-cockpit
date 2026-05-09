import { defineStore } from 'pinia';

export const useToastStore = defineStore('toast', {
  state: () => ({ items: [] }),
  actions: {
    show(message, type = 'success') {
      const id = Date.now();
      this.items.push({ id, message, type });
      window.setTimeout(() => this.dismiss(id), 3200);
    },
    dismiss(id) {
      this.items = this.items.filter((item) => item.id !== id);
    }
  }
});
