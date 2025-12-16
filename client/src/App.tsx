import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Menu } from './components/Menu/Menu';
import { Drinks } from './components/Drinks/Drinks';
import { Footer } from './components/Footer/Footer';
import { Cart } from './components/Cart/Cart';
import { Checkout } from './components/Checkout/Checkout';
import { AdminLogin } from './admin/AdminLogin';
import { AdminLayout } from './admin/AdminLayout';
import { Dashboard } from './admin/pages/Dashboard';
import { Orders } from './admin/pages/Orders';
import { MenuManagement } from './admin/pages/MenuManagement';
import { Categories } from './admin/pages/Categories';
import './App.css';

function HomePage() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Menu />
        <Drinks />
      </main>
      <Footer />
      <Cart />
      <Checkout />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="menu" element={<MenuManagement />} />
          <Route path="categories" element={<Categories />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

