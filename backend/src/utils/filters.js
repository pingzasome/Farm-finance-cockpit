import mongoose from 'mongoose';

export const buildQueryFilters = (query, dateField = 'date') => {
  const filter = {};
  const {
    year,
    month,
    gardenId,
    seasonId,
    fruitType,
    category,
    phase,
    startDate,
    endDate,
    status
  } = query;

  if (gardenId && mongoose.Types.ObjectId.isValid(gardenId)) filter.gardenId = gardenId;
  if (seasonId && mongoose.Types.ObjectId.isValid(seasonId)) filter.seasonId = seasonId;
  if (fruitType) filter.fruitType = fruitType;
  if (category) filter.category = category;
  if (phase) filter.phase = phase;
  if (status) filter.status = status;

  const dateFilter = {};
  if (year) {
    const y = Number(year);
    const startMonth = month ? Number(month) - 1 : 0;
    const endMonth = month ? Number(month) : 12;
    dateFilter.$gte = new Date(y, startMonth, 1);
    dateFilter.$lt = new Date(y, endMonth, 1);
  }
  if (startDate) dateFilter.$gte = new Date(startDate);
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    dateFilter.$lte = end;
  }
  if (Object.keys(dateFilter).length) filter[dateField] = dateFilter;
  return filter;
};

export const escapeCsv = (value) => {
  if (value === null || value === undefined) return '';
  const text = String(value).replace(/"/g, '""');
  return /[",\n]/.test(text) ? `"${text}"` : text;
};

export const toCsv = (rows, columns) => {
  const header = columns.map((column) => escapeCsv(column.label)).join(',');
  const body = rows.map((row) => columns.map((column) => escapeCsv(column.value(row))).join(','));
  return [header, ...body].join('\n');
};
