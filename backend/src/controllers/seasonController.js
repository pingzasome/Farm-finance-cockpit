import Season from '../models/Season.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  createDocument,
  deleteDocument,
  getDocument,
  listDocuments,
  updateDocument
} from './crudController.js';

const populate = [{ path: 'gardenId', select: 'name fruitType' }];

export const getSeasons = asyncHandler(listDocuments(Season, { dateField: 'startDate', populate }));
export const getSeason = asyncHandler(getDocument(Season, populate));
export const createSeason = asyncHandler(createDocument(Season));
export const updateSeason = asyncHandler(updateDocument(Season));
export const deleteSeason = asyncHandler(deleteDocument(Season));
