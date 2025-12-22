import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  Tags,
  LogOut,
  Menu,
  X,
  Languages,
  ExternalLink
} from 'lucide-react';
import './AdminLayout.css';

const API_URL = import.meta.env.VITE_API_URL || '';

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const langs = ['sk', 'en', 'ka'];
    const currentIdx = langs.indexOf(i18n.language.split('-')[0]);
    const nextLang = langs[(currentIdx + 1) % langs.length];
    i18n.changeLanguage(nextLang);
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    // Verify token
    fetch(`${API_URL}/api/admin/verify.php`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      if (!res.ok) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin/login');
      }
    }).catch(() => {
      navigate('/admin/login');
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  return (
    <div className={`admin-layout ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <img src="/logonew.jpeg" alt="Tilisma" className="sidebar-logo" />
          <span className="sidebar-title">{t('admin.panel')}</span>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin/dashboard" className="nav-item">
            <LayoutDashboard size={20} />
            <span>{t('admin.dashboard')}</span>
          </NavLink>
          <NavLink to="/admin/orders" className="nav-item">
            <ShoppingBag size={20} />
            <span>{t('admin.orders')}</span>
          </NavLink>
          <NavLink to="/admin/menu" className="nav-item">
            <UtensilsCrossed size={20} />
            <span>{t('admin.menu')}</span>
          </NavLink>
          <NavLink to="/admin/categories" className="nav-item">
            <Tags size={20} />
            <span>{t('admin.categories')}</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item lang-btn" onClick={toggleLanguage}>
            <Languages size={20} />
            <span>{i18n.language.split('-')[0].toUpperCase()}</span>
          </button>
          <a href="/" target="_blank" className="nav-item view-site">
            <ExternalLink size={20} />
            <span>{t('admin.viewSite')}</span>
          </a>
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={20} />
            <span>{t('admin.logout')}</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
