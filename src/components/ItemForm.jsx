import { useState } from 'react';

function ItemForm({ initialData, onSubmit, buttonText }) {
  const [form, setForm] = useState(initialData);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id || !form.name || !form.category || !form.quantity || !form.price || !form.supplier || !form.date) {
      alert('Please fill all fields');
      return;
    }
    onSubmit({ ...form, quantity: Number(form.quantity), price: Number(form.price) });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label>Item ID</label>
          <input name="id" value={form.id} onChange={handleChange} placeholder="e.g. ITM-009" />
        </div>
        <div className="form-group">
          <label>Item Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Enter item name" />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Stationery</option>
            <option>Accessories</option>
            <option>Grocery</option>
          </select>
        </div>
        <div className="form-group">
          <label>Quantity</label>
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} placeholder="Enter quantity" />
        </div>
        <div className="form-group">
          <label>Price ($)</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Enter price" />
        </div>
        <div className="form-group">
          <label>Supplier</label>
          <input name="supplier" value={form.supplier} onChange={handleChange} placeholder="Enter supplier name" />
        </div>
        <div className="form-group">
          <label>Date Added</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </div>
      </div>
      <button className="primary-btn" type="submit">{buttonText}</button>
    </form>
  );
}

export default ItemForm;
