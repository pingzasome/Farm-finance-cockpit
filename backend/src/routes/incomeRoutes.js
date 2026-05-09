import express from 'express';
import { createIncome, deleteIncome, getIncome, getIncomes, updateIncome } from '../controllers/incomeController.js';

const router = express.Router();

router.route('/').get(getIncomes).post(createIncome);
router.route('/:id').get(getIncome).put(updateIncome).delete(deleteIncome);

export default router;
