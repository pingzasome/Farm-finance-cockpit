import Income from '../models/Income.js';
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

export const getIncomes = asyncHandler(listDocuments(Income, { populate }));
export const getIncome = asyncHandler(getDocument(Income, populate));
export const createIncome = asyncHandler(createDocument(Income));
export const updateIncome = asyncHandler(updateDocument(Income));
export const deleteIncome = asyncHandler(deleteDocument(Income));
