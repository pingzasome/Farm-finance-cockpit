export const money = (value) =>
  new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(Number(value || 0));

export const number = (value, digits = 0) =>
  new Intl.NumberFormat('th-TH', { maximumFractionDigits: digits }).format(Number(value || 0));

export const date = (value) => {
  if (!value) return '-';
  return new Intl.DateTimeFormat('th-TH', { dateStyle: 'medium' }).format(new Date(value));
};

export const toInputDate = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');
