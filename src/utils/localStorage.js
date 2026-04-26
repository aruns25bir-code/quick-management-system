const STORAGE_KEY = 'quick_inventory_items';

export const sampleItems = [
  { id: 'ITM-001', name: 'Wireless Mouse', category: 'Electronics', quantity: 45, price: 25, supplier: 'Tech World', date: '2026-04-01' },
  { id: 'ITM-002', name: 'Keyboard', category: 'Electronics', quantity: 8, price: 45, supplier: 'Digital Store', date: '2026-04-02' },
  { id: 'ITM-003', name: 'USB-C Cable', category: 'Accessories', quantity: 0, price: 10, supplier: 'Cable Hub', date: '2026-04-05' },
  { id: 'ITM-004', name: 'Office Chair', category: 'Furniture', quantity: 12, price: 120, supplier: 'Wood Mart', date: '2026-04-08' },
  { id: 'ITM-005', name: 'Notebook', category: 'Stationery', quantity: 60, price: 2.5, supplier: 'Paper Hub', date: '2026-04-10' },
  { id: 'ITM-006', name: 'Pen Pack', category: 'Stationery', quantity: 5, price: 1.2, supplier: 'Paper Hub', date: '2026-04-12' },
  { id: 'ITM-007', name: 'Monitor 24 inch', category: 'Electronics', quantity: 3, price: 150, supplier: 'Tech World', date: '2026-04-15' },
  { id: 'ITM-008', name: 'Desk Lamp', category: 'Accessories', quantity: 0, price: 18, supplier: 'Home Bright', date: '2026-04-18' }
];

export const getStatus = (quantity) => {
  const qty = Number(quantity);
  if (qty === 0) return 'Out of Stock';
  if (qty <= 10) return 'Low Stock';
  return 'In Stock';
};

export const getItems = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleItems));
    return sampleItems;
  }
  return JSON.parse(saved);
};

export const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};
