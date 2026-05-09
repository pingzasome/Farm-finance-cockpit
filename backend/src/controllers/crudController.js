import { buildQueryFilters } from '../utils/filters.js';
import Garden from '../models/Garden.js';

const normalizeFilters = async (Model, query, dateField) => {
  const filter = buildQueryFilters(query, dateField);
  const gardenScopedModels = ['Season', 'Income', 'Expense'];

  if (Model.modelName === 'Garden') {
    delete filter[dateField];
    return filter;
  }

  if (Model.modelName === 'Income') {
    delete filter.category;
    delete filter.phase;
  }

  if (Model.modelName === 'Expense') {
    delete filter.fruitType;
  }

  if (gardenScopedModels.includes(Model.modelName) && query.fruitType && !query.gardenId) {
    const gardens = await Garden.find({ fruitType: query.fruitType }).select('_id');
    filter.gardenId = { $in: gardens.map((garden) => garden._id) };
  }

  return filter;
};

export const listDocuments = (Model, options = {}) => async (req, res) => {
  const dateField = options.dateField || 'date';
  const filter = await normalizeFilters(Model, req.query, dateField);
  const documents = await Model.find(filter)
    .populate(options.populate || [])
    .sort({ [options.sortField || 'createdAt']: -1 });
  res.json(documents);
};

export const getDocument = (Model, populate = []) => async (req, res) => {
  const document = await Model.findById(req.params.id).populate(populate);
  if (!document) {
    res.status(404);
    throw new Error('ไม่พบข้อมูล');
  }
  res.json(document);
};

export const createDocument = (Model) => async (req, res) => {
  const document = await Model.create(req.body);
  res.status(201).json(document);
};

export const updateDocument = (Model) => async (req, res) => {
  const document = await Model.findById(req.params.id);
  if (!document) {
    res.status(404);
    throw new Error('ไม่พบข้อมูล');
  }
  Object.assign(document, req.body);
  await document.save();
  res.json(document);
};

export const deleteDocument = (Model) => async (req, res) => {
  const document = await Model.findById(req.params.id);
  if (!document) {
    res.status(404);
    throw new Error('ไม่พบข้อมูล');
  }
  await document.deleteOne();
  res.json({ message: 'ลบข้อมูลสำเร็จ' });
};
