import { useNavigate, useParams } from 'react-router-dom';
import ItemForm from '../components/ItemForm.jsx';
import { getItems, saveItems } from '../utils/localStorage.js';

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const items = getItems();
  const item = items.find((product) => product.id === id);

  const updateItem = (updatedItem) => {
    const updatedItems = items.map((product) => product.id === id ? updatedItem : product);
    saveItems(updatedItems);
    navigate('/inventory');
  };

  if (!item) {
    return <h2>Item not found</h2>;
  }

  return (
    <section>
      <div className="page-title">
        <h1>Edit Item - {id}</h1>
        <p>Update inventory item details.</p>
      </div>
      <ItemForm initialData={item} onSubmit={updateItem} buttonText="Update Item" />
    </section>
  );
}

export default EditItem;
