import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ShoppingBag,
  TrendingUp,
  Clock,
  DollarSign,
  UtensilsCrossed,
  RefreshCw
} from 'lucide-react';
import './Dashboard.css';

const API_URL = import.meta.env.VITE_API_URL || '';

interface Stats {
  totalOrders: number;
  pendingOrders: number;
  todayOrders: number;
  totalRevenue: number;
  menuItems: number;
}

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  const fetchStats = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`${API_URL}/api/admin/stats.php`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>{t('admin.dashboard')}</h1>
          <p>{t('admin.panel')} - Tilisma Restaurant</p>
        </div>
        <button className="refresh-btn" onClick={fetchStats} disabled={loading}>
          <RefreshCw size={18} className={loading ? 'spinning' : ''} />
          {t('admin.dashboard')}
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon orders">
            <ShoppingBag size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.totalOrders || 0}</span>
            <span className="stat-label">{t('admin.totalOrders')}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon pending">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.pendingOrders || 0}</span>
            <span className="stat-label">{t('admin.pending')}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon today">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.todayOrders || 0}</span>
            <span className="stat-label">{t('admin.todayOrders')}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">
            <DollarSign size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">€{(stats?.totalRevenue || 0).toFixed(2)}</span>
            <span className="stat-label">{t('cart.total')}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon menu">
            <UtensilsCrossed size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{stats?.menuItems || 0}</span>
            <span className="stat-label">{t('admin.menuItems')}</span>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>{t('admin.actions') || 'Quick Actions'}</h2>
        <div className="actions-grid">
          <a href="/admin/orders" className="action-card">
            <ShoppingBag size={32} />
            <span>{t('admin.orders')}</span>
          </a>
          <a href="/admin/menu" className="action-card">
            <UtensilsCrossed size={32} />
            <span>{t('admin.menu')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
