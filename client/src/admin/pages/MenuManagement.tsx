import { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Pencil, 
  Trash2, 
  X,
  Save
} from 'lucide-react';
import './MenuManagement.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface Category {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

interface MenuItem {
  id: number;
  name: string;
  weight: string;
  price: number;
  description: string;
  allergens: string;
  category_id: number;
  category_name?: string;
  image: string;
}

const emptyItem: Omit<MenuItem, 'id' | 'category_name'> = {
  name: '',
  weight: '',
  price: 0,
  description: '',
  allergens: '',
  category_id: 1,
  image: ''
};

export function MenuManagement() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState(emptyItem);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const [menuRes, catRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/menu`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch(`${API_URL}/api/admin/categories`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      
      const menuData = await menuRes.json();
      const catData = await catRes.json();
      
      setItems(menuData);
      setCategories(catData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openModal = (item?: MenuItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        weight: item.weight,
        price: item.price,
        description: item.description,
        allergens: item.allergens,
        category_id: item.category_id,
        image: item.image || ''
      });
    } else {
      setEditingItem(null);
      setFormData(emptyItem);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData(emptyItem);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('adminToken');
      const url = editingItem 
        ? `${API_URL}/api/admin/menu/${editingItem.id}`
        : `${API_URL}/api/admin/menu`;
      
      await fetch(url, {
        method: editingItem ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      fetchData();
      closeModal();
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const deleteItem = async (id: number) => {
    if (!confirm('Naozaj chcete vymazať túto položku?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/api/admin/menu/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category_id === Number(categoryFilter);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-management">
      <div className="page-header">
        <div>
          <h1>Menu</h1>
          <p>Správa položiek v menu</p>
        </div>
        <button className="add-btn" onClick={() => openModal()}>
          <Plus size={18} />
          Pridať položku
        </button>
      </div>

      <div className="menu-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Hľadať položku..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="category-filter"
        >
          <option value="all">Všetky kategórie</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      <div className="menu-table-wrapper">
        <table className="menu-table">
          <thead>
            <tr>
              <th>Názov</th>
              <th>Kategória</th>
              <th>Hmotnosť</th>
              <th>Cena</th>
              <th>Alergény</th>
              <th>Akcie</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="loading-cell">Načítavam...</td>
              </tr>
            ) : filteredItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-cell">Žiadne položky</td>
              </tr>
            ) : (
              filteredItems.map(item => (
                <tr key={item.id}>
                  <td>
                    <div className="item-name">
                      <strong>{item.name}</strong>
                      <span className="item-desc">{item.description?.substring(0, 50)}...</span>
                    </div>
                  </td>
                  <td>{item.category_name}</td>
                  <td>{item.weight}</td>
                  <td className="price-cell">€{Number(item.price).toFixed(2)}</td>
                  <td>{item.allergens || '-'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="edit-btn" onClick={() => openModal(item)}>
                        <Pencil size={16} />
                      </button>
                      <button className="delete-btn" onClick={() => deleteItem(item.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingItem ? 'Upraviť položku' : 'Nová položka'}</h2>
              <button className="close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Názov</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Kategória</label>
                  <select
                    value={formData.category_id}
                    onChange={(e) => setFormData({ ...formData, category_id: Number(e.target.value) })}
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Hmotnosť</label>
                  <input
                    type="text"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="napr. 300gr"
                  />
                </div>
                <div className="form-group">
                  <label>Cena (€)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Popis</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Alergény</label>
                  <input
                    type="text"
                    value={formData.allergens}
                    onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
                    placeholder="napr. 1, 3, 7"
                  />
                </div>
                <div className="form-group">
                  <label>Obrázok (URL)</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="/images/..."
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={closeModal}>
                  Zrušiť
                </button>
                <button type="submit" className="save-btn">
                  <Save size={16} />
                  {editingItem ? 'Uložiť zmeny' : 'Vytvoriť'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
