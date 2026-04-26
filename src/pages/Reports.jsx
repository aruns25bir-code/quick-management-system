import { useEffect, useState } from 'react';
import { getItems, getStatus } from '../utils/localStorage.js';

function Reports() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
  }, []);

  const totalQuantity = items.reduce((sum, item) => sum + Number(item.quantity), 0);
  const totalValue = items.reduce((sum, item) => sum + Number(item.quantity) * Number(item.price), 0);
  const inStock = items.filter((item) => getStatus(item.quantity) === 'In Stock').length;
  const lowStock = items.filter((item) => getStatus(item.quantity) === 'Low Stock').length;
  const outStock = items.filter((item) => getStatus(item.quantity) === 'Out of Stock').length;

  const categorySummary = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { items: 0, quantity: 0, value: 0 };
    }
    acc[item.category].items += 1;
    acc[item.category].quantity += Number(item.quantity);
    acc[item.category].value += Number(item.quantity) * Number(item.price);
    return acc;
  }, {});

  return (
    <section>
      <div className="page-title">
        <h1>Reports</h1>
        <p>Inventory summary, category report, and stock status report.</p>
      </div>

      <div className="report-grid">
        <div className="report-box"><span>Total Items</span><strong>{items.length}</strong></div>
        <div className="report-box"><span>Total Quantity</span><strong>{totalQuantity}</strong></div>
        <div className="report-box"><span>Total Value</span><strong>${totalValue.toFixed(2)}</strong></div>
      </div>

      <div className="report-layout">
        <div className="table-card report-table">
          <h2>Category Summary</h2>
          <table>
            <thead>
              <tr><th>Category</th><th>Items</th><th>Quantity</th><th>Total Value</th></tr>
            </thead>
            <tbody>
              {Object.entries(categorySummary).map(([category, data]) => (
                <tr key={category}>
                  <td>{category}</td>
                  <td>{data.items}</td>
                  <td>{data.quantity}</td>
                  <td>${data.value.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="status-card">
          <h2>Stock Status Summary</h2>
          <div className="status-row"><span className="dot green"></span> In Stock <b>{inStock}</b></div>
          <div className="status-row"><span className="dot yellow"></span> Low Stock <b>{lowStock}</b></div>
          <div className="status-row"><span className="dot red"></span> Out of Stock <b>{outStock}</b></div>
        </div>
      </div>
    </section>
  );
}

export default Reports;
