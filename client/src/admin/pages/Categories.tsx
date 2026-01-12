import { useState, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  GripVertical
} from 'lucide-react';
import './Categories.css';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '';

interface Category {
  id: number;
  name: string;
  name_en?: string;
  name_ka?: string;
  slug: string;
  sort_order: number;
}

const emptyCategory: Omit<Category, 'id'> = {
  name: '',
  name_en: '',
  name_ka: '',
  slug: '',
  sort_order: 99
};

export function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState(emptyCategory);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/admin/categories.php`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        name_en: category.name_en || '',
        name_ka: category.name_ka || '',
        slug: category.slug,
        sort_order: category.sort_order
      });
    } else {
      setEditingCategory(null);
      setFormData(emptyCategory);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData(emptyCategory);
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: editingCategory ? formData.slug : generateSlug(name)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('adminToken');
      const url = editingCategory
        ? `${API_URL}/api/admin/categories.php?id=${editingCategory.id}`
        : `${API_URL}/api/admin/categories.php`;

      await fetch(url, {
        method: editingCategory ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      fetchCategories();
      closeModal();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const deleteCategory = async (id: number) => {
    if (!confirm('Naozaj chcete vymazať túto kategóriu? Položky v tejto kategórii môžu byť ovplyvnené.')) return;

    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/api/admin/categories.php?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchCategories();
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  return (
    <div className="categories-page">
      <div className="page-header">
        <div>
          <h1>Kategórie</h1>
          <p>Správa kategórií menu</p>
        </div>
        <button className="add-btn" onClick={() => openModal()}>
          <Plus size={18} />
          Pridať kategóriu
        </button>
      </div>

      <div className="categories-list">
        {loading ? (
          <div className="loading">Načítavam...</div>
        ) : categories.length === 0 ? (
          <div className="empty">Žiadne kategórie</div>
        ) : (
          categories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-drag">
                <GripVertical size={20} />
              </div>
              <div className="category-info">
                <strong>{category.name}</strong>
                <span className="category-slug">{category.slug}</span>
              </div>
              <div className="category-order">
                Poradie: {category.sort_order}
              </div>
              <div className="category-actions">
                <button className="edit-btn" onClick={() => openModal(category)}>
                  <Pencil size={16} />
                </button>
                <button className="delete-btn" onClick={() => deleteCategory(category.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingCategory ? 'Upraviť kategóriu' : 'Nová kategória'}</h2>
              <button className="close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="language-tabs">
                <div className="language-group">
                  <h3 className="language-title">Slovenčina (Default)</h3>
                  <div className="form-group">
                    <label>Názov kategórie</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="napr. Hlavné jedlá"
                      required
                    />
                  </div>
                </div>

                <div className="language-group translation-group">
                  <h3 className="language-title">English</h3>
                  <div className="form-group">
                    <label>Name (English)</label>
                    <input
                      type="text"
                      value={formData.name_en}
                      onChange={(e) => setFormData({ ...formData, name_en: e.target.value })}
                      placeholder="e.g. Main Dishes"
                    />
                  </div>
                </div>

                <div className="language-group translation-group">
                  <h3 className="language-title">ქართული (Georgian)</h3>
                  <div className="form-group">
                    <label>სახელი (Georgian)</label>
                    <input
                      type="text"
                      value={formData.name_ka}
                      onChange={(e) => setFormData({ ...formData, name_ka: e.target.value })}
                      placeholder="მაგ. მთავარი კერძები"
                    />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Slug (URL)</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="napr. hlavne-jedla"
                  required
                />
                <span className="hint">Automaticky generovaný z názvu</span>
              </div>

              <div className="form-group">
                <label>Poradie zobrazenia</label>
                <input
                  type="number"
                  min="1"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({ ...formData, sort_order: Number(e.target.value) })}
                  required
                />
                <span className="hint">Nižšie číslo = vyššie v zozname</span>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={closeModal}>
                  Zrušiť
                </button>
                <button type="submit" className="save-btn">
                  <Save size={16} />
                  {editingCategory ? 'Uložiť zmeny' : 'Vytvoriť'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
