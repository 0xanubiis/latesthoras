import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NewCollection from './components/NewCollection';
import BrandStatement from './components/BrandStatement';
import FeaturedProducts from './components/FeaturedProducts';
import Lookbook from './components/Lookbook';
import Footer from './components/Footer';
import ProductDetail from './components/product/ProductDetail';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminLogin from './components/AdminLogin';
import Dashboard from './components/Dashboard';
import Shop from './components/Shop';
import AboutPage from './components/AboutPage';
import DropsPage from './components/DropsPage';

function App() {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'shop' | 'drops' | 'about' | 'cart' | 'checkout' | 'admin-login' | 'dashboard'>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogoClick = () => {
    setSelectedProductId(null);
    setCurrentPage('home');
  };

  const handleShopClick = () => {
    setSelectedProductId(null);
    setCurrentPage('shop');
  };

  const handleDropsClick = () => {
    setSelectedProductId(null);
    setCurrentPage('drops');
  };

  const handleAboutClick = () => {
    setSelectedProductId(null);
    setCurrentPage('about');
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  if (currentPage === 'dashboard' && isAuthenticated) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div style={{ backgroundColor: '#1A1A1A' }}>
      {currentPage === 'admin-login' ? (
        <AdminLogin onBack={handleLogoClick} onLogin={handleLogin} />
      ) : (
        <>
          <Navbar
            onLogoClick={handleLogoClick}
            onCartClick={() => setCurrentPage('cart')}
            onShopClick={handleShopClick}
            onDropsClick={handleDropsClick}
            onAboutClick={handleAboutClick}
          />
          {currentPage === 'checkout' ? (
            <Checkout onBack={() => setCurrentPage('cart')} />
          ) : currentPage === 'cart' ? (
            <Cart onBack={() => setCurrentPage('home')} onCheckout={() => setCurrentPage('checkout')} />
          ) : currentPage === 'shop' ? (
            <Shop onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage('home');
            }} />
          ) : currentPage === 'drops' ? (
            <DropsPage onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage('home');
            }} />
          ) : currentPage === 'about' ? (
            <AboutPage onExploreClick={handleShopClick} />
          ) : selectedProductId === null ? (
            <>
              <Hero />
              <NewCollection onSelectProduct={setSelectedProductId} />
              <BrandStatement />
              <FeaturedProducts onSelectProduct={setSelectedProductId} />
              <Lookbook />
            </>
          ) : (
            <ProductDetail
              productId={selectedProductId}
              onSelectProduct={setSelectedProductId}
            />
          )}
          <Footer onAdminClick={() => setCurrentPage('admin-login')} />
        </>
      )}
    </div>
  );
}

export default App;
