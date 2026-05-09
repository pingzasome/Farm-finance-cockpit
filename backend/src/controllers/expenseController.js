import Expense from '../models/Expense.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  createDocument,
  deleteDocument,
  getDocument,
  listDocuments,
  updateDocument
} from './crudController.js';

const populate = [
  { path: 'gardenId', select: 'name fruitType' },
  { path: 'seasonId', select: 'name status' }
];

export const getExpenses = asyncHandler(listDocuments(Expense, { populate }));
export const getExpense = asyncHandler(getDocument(Expense, populate));
export const createExpense = asyncHandler(createDocument(Expense));
export const updateExpense = asyncHandler(updateDocument(Expense));
export const deleteExpense = asyncHandler(deleteDocument(Expense));
