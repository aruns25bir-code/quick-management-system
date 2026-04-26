import { useEffect, useState } from 'react';
import { Boxes, AlertTriangle, XCircle, DollarSign } from 'lucide-react';
import DashboardCard from '../components/DashboardCard.jsx';
import InventoryTable from '../components/InventoryTable.jsx';
import { getItems, saveItems, getStatus } from '../utils/localStorage.js';

function Dashboard() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getItems());
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Delete this item?')) {
      const updated = items.filter((item) => item.id !== id);
      setItems(updated);
      saveItems(updated);
    }
  };

  const totalValue = items.reduce((sum, item) => sum + Number(item.quantity) * Number(item.price), 0);
  const lowStock = items.filter((item) => getStatus(item.quantity) === 'Low Stock').length;
  const outStock = items.filter((item) => getStatus(item.quantity) === 'Out of Stock').length;

  return (
    <section>
      <div className="page-title">
        <h1>Dashboard</h1>
        <p>Overview of your inventory stock and value.</p>
      </div>

      <div className="card-grid">
        <DashboardCard title="Total Items" value={items.length} icon={<Boxes />} color="#e0f2fe" />
        <DashboardCard title="Low Stock" value={lowStock} icon={<AlertTriangle />} color="#fef3c7" />
        <DashboardCard title="Out of Stock" value={outStock} icon={<XCircle />} color="#fee2e2" />
        <DashboardCard title="Total Value" value={`$${totalValue.toFixed(2)}`} icon={<DollarSign />} color="#dcfce7" />
      </div>

      <div className="section-header">
        <h2>Recent Items</h2>
      </div>
      <InventoryTable items={items.slice(0, 5)} onDelete={handleDelete} />
    </section>
  );
}

export default Dashboard;
