import { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Upload,
  Image as ImageIcon,
  Loader2,
  ChevronDown,
  ChevronRight,
  GripVertical,
  Package
} from 'lucide-react';
import './MenuManagement.css';

const API_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '';

interface Category {
  id: number;
  name: string;
  slug: string;
  sort_order: number;
}

interface MenuItem {
  id: number;
  name: string;
  name_en?: string;
  name_ka?: string;
  weight: string;
  price: number;
  description: string;
  description_en?: string;
  description_ka?: string;
  allergens: string;
  category_id: number;
  category_name?: string;
  image: string;
}

const emptyItem: Omit<MenuItem, 'id' | 'category_name'> = {
  name: '',
  name_en: '',
  name_ka: '',
  weight: '',
  price: 0,
  description: '',
  description_en: '',
  description_ka: '',
  allergens: '',
  category_id: 1,
  image: ''
};

export function MenuManagement() {
  const { t: _t } = useTranslation();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState(emptyItem);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const [menuRes, catRes] = await Promise.all([
        fetch(`${API_URL}/api/admin/menu.php`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch(`${API_URL}/api/admin/categories.php`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);

      const menuData = await menuRes.json();
      const catData = await catRes.json();

      setItems(menuData);
      setCategories(catData);

      // Expand all categories by default
      setExpandedCategories(new Set(catData.map((c: Category) => c.id)));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Get items for a specific category
  const getItemsByCategory = (categoryId: number) => {
    return items.filter(item => {
      const matchesCategory = item.category_id === categoryId;
      const matchesSearch = !search ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  };

  // Get count of items in category (including filtered)
  const getCategoryItemCount = (categoryId: number) => {
    return getItemsByCategory(categoryId).length;
  };

  // Toggle category expansion
  const toggleCategory = (categoryId: number) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  // Expand/collapse all
  const expandAll = () => {
    setExpandedCategories(new Set(categories.map(c => c.id)));
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  const openModal = (item?: MenuItem, categoryId?: number) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        name_en: item.name_en || '',
        name_ka: item.name_ka || '',
        weight: item.weight,
        price: item.price,
        description: item.description,
        description_en: item.description_en || '',
        description_ka: item.description_ka || '',
        allergens: item.allergens,
        category_id: item.category_id,
        image: item.image || ''
      });
      setImagePreview(item.image || null);
    } else {
      setEditingItem(null);
      setFormData({
        ...emptyItem,
        category_id: categoryId || categories[0]?.id || 1
      });
      setImagePreview(null);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData(emptyItem);
    setImagePreview(null);
    setIsDragging(false);
  };

  // Image upload handler
  const uploadImage = async (file: File) => {
    setIsUploading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const formDataUpload = new FormData();
      formDataUpload.append('image', file);

      const response = await fetch(`${API_URL}/api/admin/upload.php`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formDataUpload
      });

      const data = await response.json();

      if (data.success && data.path) {
        setFormData(prev => ({ ...prev, image: data.path }));
        setImagePreview(data.path);
      } else {
        alert(data.error || 'Nepodarilo sa nahrať obrázok');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Chyba pri nahrávaní obrázku');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadImage(file);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      uploadImage(file);
    } else {
      alert('Prosím nahrajte platný obrazový súbor (JPEG, PNG, WebP)');
    }
  }, []);

  const removeImage = async () => {
    if (formData.image && formData.image.startsWith('/uploads/')) {
      try {
        const token = localStorage.getItem('adminToken');
        await fetch(`${API_URL}/api/admin/upload.php`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ url: formData.image })
        });
      } catch (error) {
        console.error('Error deleting image:', error);
      }
    }
    setFormData(prev => ({ ...prev, image: '' }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('adminToken');
      const url = editingItem
        ? `${API_URL}/api/admin/menu.php?id=${editingItem.id}`
        : `${API_URL}/api/admin/menu.php`;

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
      await fetch(`${API_URL}/api/admin/menu.php?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchData();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  // Check if any category has items matching search
  const hasSearchResults = search ?
    categories.some(cat => getCategoryItemCount(cat.id) > 0) : true;

  return (
    <div className="menu-management">
      <div className="page-header">
        <div>
          <h1>Menu</h1>
          <p>Správa položiek podľa kategórií</p>
        </div>
        <div className="header-actions">
          <button className="add-btn" onClick={() => openModal()}>
            <Plus size={18} />
            Pridať položku
          </button>
        </div>
      </div>

      <div className="menu-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Hľadať v menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="toolbar-actions">
          <button className="toolbar-btn" onClick={expandAll}>
            Rozbaliť všetko
          </button>
          <button className="toolbar-btn" onClick={collapseAll}>
            Zbaliť všetko
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <Loader2 className="spin" size={32} />
          <span>Načítavam menu...</span>
        </div>
      ) : !hasSearchResults ? (
        <div className="empty-state">
          <Search size={48} />
          <h3>Žiadne výsledky</h3>
          <p>Pre "{search}" sa nenašli žiadne položky</p>
          <button className="toolbar-btn" onClick={() => setSearch('')}>
            Zrušiť hľadanie
          </button>
        </div>
      ) : (
        <div className="categories-list">
          {categories.map(category => {
            const categoryItems = getItemsByCategory(category.id);
            const isExpanded = expandedCategories.has(category.id);
            const itemCount = categoryItems.length;

            // Skip empty categories when searching
            if (search && itemCount === 0) return null;

            return (
              <div key={category.id} className={`category-section ${isExpanded ? 'expanded' : ''}`}>
                <div className="category-header" onClick={() => toggleCategory(category.id)}>
                  <div className="category-header-left">
                    <button className="expand-btn">
                      {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    </button>
                    <div className="category-info">
                      <h3>{category.name}</h3>
                      <span className="item-count">
                        {itemCount} {itemCount === 1 ? 'položka' : itemCount < 5 ? 'položky' : 'položiek'}
                      </span>
                    </div>
                  </div>
                  <div className="category-header-right">
                    <button
                      className="add-to-category-btn"
                      onClick={(e) => { e.stopPropagation(); openModal(undefined, category.id); }}
                    >
                      <Plus size={16} />
                      Pridať
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="category-items">
                    {itemCount === 0 ? (
                      <div className="category-empty">
                        <Package size={24} />
                        <span>Táto kategória je prázdna</span>
                        <button
                          className="add-first-btn"
                          onClick={() => openModal(undefined, category.id)}
                        >
                          <Plus size={16} />
                          Pridať prvú položku
                        </button>
                      </div>
                    ) : (
                      categoryItems.map(item => (
                        <div key={item.id} className="menu-item-card">
                          <div className="item-drag-handle">
                            <GripVertical size={16} />
                          </div>

                          <div className="item-image">
                            {item.image ? (
                              <img src={item.image} alt={item.name} />
                            ) : (
                              <div className="no-image">
                                <ImageIcon size={20} />
                              </div>
                            )}
                          </div>

                          <div className="item-details">
                            <div className="item-main">
                              <h4>{item.name}</h4>
                              <p className="item-description">
                                {item.description?.substring(0, 80)}
                                {item.description?.length > 80 ? '...' : ''}
                              </p>
                            </div>
                            <div className="item-meta">
                              {item.weight && (
                                <span className="item-weight">{item.weight}</span>
                              )}
                              {item.allergens && (
                                <span className="item-allergens">Alergény: {item.allergens}</span>
                              )}
                            </div>
                          </div>

                          <div className="item-price">
                            €{Number(item.price).toFixed(2)}
                          </div>

                          <div className="item-actions">
                            <button
                              className="edit-btn"
                              onClick={() => openModal(item)}
                              title="Upraviť"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              className="delete-btn"
                              onClick={() => deleteItem(item.id)}
                              title="Vymazať"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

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
              <div className="language-tabs">
                <div className="language-group">
                  <h3 className="language-title">Slovenčina (Default)</h3>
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
                    <label>Popis</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={2}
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
                      placeholder="English name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description (English)</label>
                    <textarea
                      value={formData.description_en}
                      onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                      rows={2}
                      placeholder="English description"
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
                      placeholder="ქართული სახელი"
                    />
                  </div>
                  <div className="form-group">
                    <label>აღწერა (Georgian)</label>
                    <textarea
                      value={formData.description_ka}
                      onChange={(e) => setFormData({ ...formData, description_ka: e.target.value })}
                      rows={2}
                      placeholder="ქართული აღწერა"
                    />
                  </div>
                </div>
              </div>

              <div className="form-row">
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
                <div className="form-group">
                  <label>Alergény</label>
                  <input
                    type="text"
                    value={formData.allergens}
                    onChange={(e) => setFormData({ ...formData, allergens: e.target.value })}
                    placeholder="napr. 1, 3, 7"
                  />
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
                <label>Obrázok</label>
                <div
                  className={`image-upload-area ${isDragging ? 'dragging' : ''} ${imagePreview ? 'has-image' : ''}`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                  />

                  {isUploading ? (
                    <div className="upload-loading">
                      <Loader2 className="spin" size={32} />
                      <span>Nahrávam...</span>
                    </div>
                  ) : imagePreview ? (
                    <div className="image-preview">
                      <img src={imagePreview} alt="Preview" />
                      <div className="image-overlay">
                        <button
                          type="button"
                          className="remove-image-btn"
                          onClick={(e) => { e.stopPropagation(); removeImage(); }}
                        >
                          <Trash2 size={18} />
                          Odstrániť
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="upload-placeholder">
                      {isDragging ? (
                        <>
                          <Upload size={40} />
                          <span>Pustite súbor sem</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon size={40} />
                          <span>Kliknite alebo pretiahnite obrázok</span>
                          <small>JPEG, PNG, WebP • max 5MB</small>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="url-input-wrapper">
                  <span className="url-label">alebo zadajte URL:</span>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => {
                      setFormData({ ...formData, image: e.target.value });
                      setImagePreview(e.target.value || null);
                    }}
                    placeholder="/uploads/... alebo https://..."
                    className="url-input"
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
