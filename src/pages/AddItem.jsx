import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import { getItems, saveItems } from '../utils/localStorage.js';

const initialData = {
  id: '',
  name: '',
  category: 'Electronics',
  quantity: '',
  price: '',
  supplier: '',
  date: new Date().toISOString().slice(0, 10)
};

function AddItem() {
  const navigate = useNavigate();

  const addItem = (item) => {
    const items = getItems();
    if (items.some((oldItem) => oldItem.id === item.id)) {
      alert('Item ID already exists');
      return;
    }
    saveItems([...items, item]);
    navigate('/inventory');
  };

  return (
    <section>
      <div className="page-title">
        <h1>Add New Item</h1>
        <p>Enter item details and save it to inventory.</p>
      </div>
      <ItemForm initialData={initialData} onSubmit={addItem} buttonText="Save Item" />
    </section>
  );
}

export default AddItem;
