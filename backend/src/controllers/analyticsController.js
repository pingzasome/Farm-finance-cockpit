import Garden from '../models/Garden.js';
import Income from '../models/Income.js';
import Expense from '../models/Expense.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { buildQueryFilters, toCsv } from '../utils/filters.js';

const monthName = (month) => ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'][month - 1];

const sum = (rows, key) => rows.reduce((total, row) => total + Number(row[key] || 0), 0);

const baseData = async (query) => {
  const incomeFilter = buildQueryFilters(query);
  const expenseFilter = buildQueryFilters(query);
  delete incomeFilter.category;
  delete incomeFilter.phase;
  delete expenseFilter.fruitType;

  const gardenQuery = query.fruitType ? { fruitType: query.fruitType } : {};
  const gardens = await Garden.find(gardenQuery);
  if (query.fruitType && !query.gardenId) {
    const gardenIds = gardens.map((garden) => garden._id);
    incomeFilter.gardenId = { $in: gardenIds };
    expenseFilter.gardenId = { $in: gardenIds };
  }

  const [incomes, expenses] = await Promise.all([
    Income.find(incomeFilter).populate('gardenId', 'name fruitType'),
    Expense.find(expenseFilter).populate('gardenId', 'name fruitType')
  ]);
  return { gardens, incomes, expenses };
};

const expenseAnalyticsFilter = async (query, force = {}) => {
  const filter = { ...buildQueryFilters(query), ...force };
  delete filter.fruitType;
  if (query.fruitType && !query.gardenId) {
    const gardens = await Garden.find({ fruitType: query.fruitType }).select('_id');
    filter.gardenId = { $in: gardens.map((garden) => garden._id) };
  }
  return filter;
};

export const getSummary = asyncHandler(async (req, res) => {
  const { gardens, incomes, expenses } = await baseData(req.query);
  const totalIncome = sum(incomes, 'totalAmount');
  const totalExpense = sum(expenses, 'amount');
  const netProfit = totalIncome - totalExpense;
  const gardenCount = gardens.length || 1;
  const totalKg = sum(incomes, 'quantityKg');

  res.json({
    totalIncome,
    totalExpense,
    netProfit,
    gardenCount: gardens.length,
    averageCostPerGarden: totalExpense / gardenCount,
    averageProfitPerGarden: netProfit / gardenCount,
    costPerKg: totalKg ? totalExpense / totalKg : 0,
    profitPerKg: totalKg ? netProfit / totalKg : 0,
    totalKg
  });
});

export const getMonthly = asyncHandler(async (req, res) => {
  const { incomes, expenses } = await baseData(req.query);
  const months = Array.from({ length: 12 }, (_, index) => ({
    month: index + 1,
    label: monthName(index + 1),
    income: 0,
    expense: 0,
    profit: 0
  }));

  incomes.forEach((item) => {
    const row = months[new Date(item.date).getMonth()];
    row.income += item.totalAmount || 0;
  });
  expenses.forEach((item) => {
    const row = months[new Date(item.date).getMonth()];
    row.expense += item.amount || 0;
  });
  months.forEach((item) => {
    item.profit = item.income - item.expense;
  });
  res.json(months);
});

export const getCategoryExpenses = asyncHandler(async (req, res) => {
  const filter = await expenseAnalyticsFilter(req.query);
  const rows = await Expense.aggregate([
    { $match: filter },
    { $group: { _id: '$category', amount: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { amount: -1 } }
  ]);
  res.json(rows.map((row) => ({ category: row._id, amount: row.amount, count: row.count })));
});

export const getGardenProfit = asyncHandler(async (req, res) => {
  const { gardens, incomes, expenses } = await baseData(req.query);
  const rows = gardens.map((garden) => {
    const gardenId = String(garden._id);
    const income = incomes.filter((item) => String(item.gardenId?._id || item.gardenId) === gardenId);
    const expense = expenses.filter((item) => String(item.gardenId?._id || item.gardenId) === gardenId);
    const totalIncome = sum(income, 'totalAmount');
    const totalExpense = sum(expense, 'amount');
    const totalKg = sum(income, 'quantityKg');
    return {
      gardenId,
      gardenName: garden.name,
      fruitType: garden.fruitType,
      totalIncome,
      totalExpense,
      netProfit: totalIncome - totalExpense,
      costPerKg: totalKg ? totalExpense / totalKg : 0,
      profitPerKg: totalKg ? (totalIncome - totalExpense) / totalKg : 0
    };
  });
  res.json(rows.sort((a, b) => b.netProfit - a.netProfit));
});

export const getFertilizer = asyncHandler(async (req, res) => {
  const filter = await expenseAnalyticsFilter(req.query, { category: 'ปุ๋ย' });
  const rows = await Expense.aggregate([
    { $match: filter },
    {
      $group: {
        _id: '$fertilizerFormula',
        totalBags: { $sum: '$fertilizerBags' },
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 }
      }
    },
    { $sort: { totalAmount: -1 } }
  ]);
  res.json(rows.map((row) => ({
    formula: row._id || 'ไม่ระบุ',
    totalBags: row.totalBags,
    totalAmount: row.totalAmount,
    count: row.count
  })));
});

export const exportAnalytics = asyncHandler(async (req, res) => {
  const type = req.query.type || 'profit';
  const { incomes, expenses } = await baseData(req.query);
  let csv = '';

  if (type === 'incomes') {
    csv = toCsv(incomes, [
      { label: 'วันที่ขาย', value: (row) => row.date?.toISOString().slice(0, 10) },
      { label: 'สวน', value: (row) => row.gardenId?.name },
      { label: 'ผลไม้', value: (row) => row.fruitType },
      { label: 'กิโลกรัม', value: (row) => row.quantityKg },
      { label: 'ราคา/กก.', value: (row) => row.pricePerKg },
      { label: 'ยอดขาย', value: (row) => row.totalAmount },
      { label: 'ผู้ซื้อ', value: (row) => row.buyer }
    ]);
  } else if (type === 'expenses') {
    csv = toCsv(expenses, [
      { label: 'วันที่จ่าย', value: (row) => row.date?.toISOString().slice(0, 10) },
      { label: 'สวน', value: (row) => row.gardenId?.name },
      { label: 'หมวดหมู่', value: (row) => row.category },
      { label: 'ช่วงเวลา', value: (row) => row.phase },
      { label: 'รายการ', value: (row) => row.description },
      { label: 'จำนวนเงิน', value: (row) => row.amount },
      { label: 'ร้านค้า', value: (row) => row.vendor }
    ]);
  } else {
    const totalIncome = sum(incomes, 'totalAmount');
    const totalExpense = sum(expenses, 'amount');
    csv = toCsv([{ totalIncome, totalExpense, netProfit: totalIncome - totalExpense }], [
      { label: 'รายรับรวม', value: (row) => row.totalIncome },
      { label: 'รายจ่ายรวม', value: (row) => row.totalExpense },
      { label: 'กำไรสุทธิ', value: (row) => row.netProfit }
    ]);
  }

  res.header('Content-Type', 'text/csv; charset=utf-8');
  res.attachment(`orchard-${type}.csv`);
  res.send(`\uFEFF${csv}`);
});
