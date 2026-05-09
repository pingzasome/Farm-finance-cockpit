import Garden from '../models/Garden.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  createDocument,
  deleteDocument,
  getDocument,
  listDocuments,
  updateDocument
} from './crudController.js';

export const getGardens = asyncHandler(listDocuments(Garden, { dateField: 'createdAt' }));
export const getGarden = asyncHandler(getDocument(Garden));
export const createGarden = asyncHandler(createDocument(Garden));
export const updateGarden = asyncHandler(updateDocument(Garden));
export const deleteGarden = asyncHandler(deleteDocument(Garden));
