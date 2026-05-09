import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';
import GardenFormView from '../views/GardenFormView.vue';
import GardensView from '../views/GardensView.vue';
import SeasonsView from '../views/SeasonsView.vue';
import IncomesView from '../views/IncomesView.vue';
import ExpensesView from '../views/ExpensesView.vue';
import AnalyticsView from '../views/AnalyticsView.vue';
import ExportView from '../views/ExportView.vue';

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: DashboardView, meta: { title: 'Dashboard' } },
  { path: '/gardens', component: GardensView, meta: { title: 'จัดการสวน' } },
  { path: '/gardens/create', component: GardenFormView, meta: { title: 'เพิ่มสวน' } },
  { path: '/gardens/:id/edit', component: GardenFormView, meta: { title: 'แก้ไขสวน' } },
  { path: '/seasons', component: SeasonsView, meta: { title: 'รอบการผลิต' } },
  { path: '/incomes', component: IncomesView, meta: { title: 'รายรับ' } },
  { path: '/expenses', component: ExpensesView, meta: { title: 'รายจ่าย' } },
  { path: '/analytics', component: AnalyticsView, meta: { title: 'วิเคราะห์ข้อมูล' } },
  { path: '/export', component: ExportView, meta: { title: 'Export ข้อมูล' } }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
