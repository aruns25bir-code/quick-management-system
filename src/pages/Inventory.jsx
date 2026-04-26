import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import InventoryTable from '../components/InventoryTable.jsx';
import { getItems, saveItems } from '../utils/localStorage.js';

function Inventory() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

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

  const categories = ['All', ...new Set(items.map((item) => item.category))];
  const filteredItems = items.filter((item) => {
    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase()) || item.id.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = category === 'All' || item.category === category;
    return searchMatch && categoryMatch;
  });

  return (
    <section>
      <div className="page-title row-between">
        <div>
          <h1>Inventory Items</h1>
          <p>Add, edit, delete, search, and filter inventory items.</p>
        </div>
        <Link className="primary-btn small-btn" to="/add-item"><Plus size={18} /> Add Item</Link>
      </div>

      <div className="filter-card">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search by item name or ID" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => <option key={cat}>{cat}</option>)}
        </select>
      </div>

      <InventoryTable items={filteredItems} onDelete={handleDelete} />
    </section>
  );
}

export default Inventory;
