import { Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StockBadge from './StockBadge.jsx';
import { getStatus } from '../utils/localStorage.js';

function InventoryTable({ items, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Item ID</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Supplier</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan="8" className="empty-text">No inventory items found</td></tr>
          ) : (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.quantity}</td>
                <td>${Number(item.price).toFixed(2)}</td>
                <td>{item.supplier}</td>
                <td><StockBadge status={getStatus(item.quantity)} /></td>
                <td className="actions">
                  <button className="edit-btn" onClick={() => navigate(`/edit-item/${item.id}`)}><Edit size={16} /></button>
                  <button className="delete-btn" onClick={() => onDelete(item.id)}><Trash2 size={16} /></button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default InventoryTable;
