import { useState, useEffect } from 'react';
import { 
  Search, 
  RefreshCw,
  Check,
  X,
  Clock,
  Truck,
  CheckCircle,
  Trash2
} from 'lucide-react';
import './Orders.css';

const API_URL = import.meta.env.VITE_API_URL || '';

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  items: string | OrderItem[];
  total: number;
  customer_name: string;
  customer_phone: string;
  order_type: string;
  status: string;
  created_at: string;
}

const statusColors: Record<string, string> = {
  pending: '#fbbf24',
  confirmed: '#3b82f6',
  preparing: '#8b5cf6',
  ready: '#22c55e',
  completed: '#10b981',
  cancelled: '#ef4444'
};

const statusLabels: Record<string, string> = {
  pending: 'Čakajúca',
  confirmed: 'Potvrdená',
  preparing: 'Pripravuje sa',
  ready: 'Pripravená',
  completed: 'Dokončená',
  cancelled: 'Zrušená'
};

export function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/admin/orders.php`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // Refresh every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateOrderStatus = async (id: number, status: string) => {
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/api/admin/orders.php?id=${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const deleteOrder = async (id: number) => {
    if (!confirm('Naozaj chcete vymazať túto objednávku?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await fetch(`${API_URL}/api/admin/orders.php?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchOrders();
      setSelectedOrder(null);
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  const parseItems = (items: string | OrderItem[]): OrderItem[] => {
    if (typeof items === 'string') {
      try {
        return JSON.parse(items);
      } catch {
        return [];
      }
    }
    return items;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.customer_name?.toLowerCase().includes(search.toLowerCase()) ||
      order.customer_phone?.includes(search) ||
      order.id.toString().includes(search);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="orders-page">
      <div className="page-header">
        <div>
          <h1>Objednávky</h1>
          <p>Správa všetkých objednávok</p>
        </div>
        <button className="refresh-btn" onClick={fetchOrders} disabled={loading}>
          <RefreshCw size={18} className={loading ? 'spinning' : ''} />
          Obnoviť
        </button>
      </div>

      <div className="orders-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Hľadať podľa mena, telefónu, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          className="status-filter"
        >
          <option value="all">Všetky stavy</option>
          <option value="pending">Čakajúce</option>
          <option value="confirmed">Potvrdené</option>
          <option value="preparing">Pripravujú sa</option>
          <option value="ready">Pripravené</option>
          <option value="completed">Dokončené</option>
          <option value="cancelled">Zrušené</option>
        </select>
      </div>

      <div className="orders-grid">
        <div className="orders-list">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <p>Žiadne objednávky</p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div 
                key={order.id} 
                className={`order-card ${selectedOrder?.id === order.id ? 'selected' : ''}`}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="order-header">
                  <span className="order-id">#{order.id}</span>
                  <span 
                    className="order-status"
                    style={{ background: `${statusColors[order.status]}20`, color: statusColors[order.status] }}
                  >
                    {statusLabels[order.status] || order.status}
                  </span>
                </div>
                <div className="order-customer">
                  <strong>{order.customer_name || 'Neznámy'}</strong>
                  <span>{order.customer_phone || '-'}</span>
                </div>
                <div className="order-footer">
                  <span className="order-total">€{Number(order.total).toFixed(2)}</span>
                  <span className="order-time">
                    {new Date(order.created_at).toLocaleString('sk-SK')}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedOrder && (
          <div className="order-detail">
            <div className="detail-header">
              <h2>Objednávka #{selectedOrder.id}</h2>
              <button className="close-btn" onClick={() => setSelectedOrder(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="detail-status">
              <span 
                className="current-status"
                style={{ background: `${statusColors[selectedOrder.status]}20`, color: statusColors[selectedOrder.status] }}
              >
                {statusLabels[selectedOrder.status] || selectedOrder.status}
              </span>
            </div>

            <div className="status-actions">
              <button onClick={() => updateOrderStatus(selectedOrder.id, 'confirmed')}>
                <Check size={16} /> Potvrdiť
              </button>
              <button onClick={() => updateOrderStatus(selectedOrder.id, 'preparing')}>
                <Clock size={16} /> Pripravuje sa
              </button>
              <button onClick={() => updateOrderStatus(selectedOrder.id, 'ready')}>
                <Truck size={16} /> Pripravená
              </button>
              <button onClick={() => updateOrderStatus(selectedOrder.id, 'completed')}>
                <CheckCircle size={16} /> Dokončiť
              </button>
              <button className="cancel-btn" onClick={() => updateOrderStatus(selectedOrder.id, 'cancelled')}>
                <X size={16} /> Zrušiť
              </button>
            </div>

            <div className="detail-section">
              <h3>Zákazník</h3>
              <p><strong>Meno:</strong> {selectedOrder.customer_name || 'Neznámy'}</p>
              <p><strong>Telefón:</strong> {selectedOrder.customer_phone || '-'}</p>
              <p><strong>Typ:</strong> {selectedOrder.order_type === 'whatsapp' ? 'WhatsApp' : 'Glovo'}</p>
            </div>

            <div className="detail-section">
              <h3>Položky</h3>
              <div className="order-items">
                {parseItems(selectedOrder.items).map((item, index) => (
                  <div key={index} className="order-item">
                    <span className="item-qty">{item.quantity}x</span>
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">€{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-total-detail">
                <strong>Celkom:</strong>
                <strong>€{Number(selectedOrder.total).toFixed(2)}</strong>
              </div>
            </div>

            <div className="detail-section">
              <h3>Čas vytvorenia</h3>
              <p>{new Date(selectedOrder.created_at).toLocaleString('sk-SK')}</p>
            </div>

            <button className="delete-btn" onClick={() => deleteOrder(selectedOrder.id)}>
              <Trash2 size={16} /> Vymazať objednávku
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
