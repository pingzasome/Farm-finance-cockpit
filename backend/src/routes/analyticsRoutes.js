import express from 'express';
import {
  exportAnalytics,
  getCategoryExpenses,
  getFertilizer,
  getGardenProfit,
  getMonthly,
  getSummary
} from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/summary', getSummary);
router.get('/monthly', getMonthly);
router.get('/category-expenses', getCategoryExpenses);
router.get('/garden-profit', getGardenProfit);
router.get('/fertilizer', getFertilizer);
router.get('/export', exportAnalytics);

export default router;
