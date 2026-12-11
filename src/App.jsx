import { useState } from 'react';
import './App.css';
import Announcement from './components/Announcement';
import Footer from './components/Footer';
import Header from './components/Header';
import { findProduct } from './data/products';
import { useCart } from './hooks/useCart';
import { useI18n } from './i18n/useI18n';
import { useRoute } from './hooks/useRoute';
import { DEFAULT_FILTERS } from './utils/catalog';
import AccountPage from './pages/AccountPage';
import CartPage from './pages/CartPage';
import CategoryPage from './pages/CategoryPage';
import CheckoutPage from './pages/CheckoutPage';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';

export default function App() {
  const { t } = useI18n();
  const { page, param, navigate } = useRoute();
  const cart = useCart();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [search, setSearch] = useState('');

  const showCatalog = (patch = {}) => {
    setFilters({ ...DEFAULT_FILTERS, ...patch });
    setSearch('');
    navigate('/category');
  };
  const openProduct = (product) => navigate(`/product/${product.id}`);
  const addToCart = (product, qty, size, color) => {
    cart.add(product, qty, size, color);
    navigate('/cart');
  };
  const onSearch = (value) => {
    setSearch(value);
    if (page !== 'category') navigate('/category');
  };

  const goHome = () => navigate('/');
  const product = page === 'product' ? findProduct(param) : null;

  let content;
  if (page === 'home') {
    content = (
      <HomePage
        onOpenProduct={openProduct}
        onShowAll={() => showCatalog()}
        onShowStyle={(style) => showCatalog({ style })}
      />
    );
  } else if (page === 'category') {
    content = (
      <CategoryPage
        filters={filters}
        setFilters={setFilters}
        search={search}
        onOpenProduct={openProduct}
        onHome={goHome}
      />
    );
  } else if (product) {
    content = (
      <ProductPage
        key={product.id}
        product={product}
        onAddToCart={addToCart}
        onOpenProduct={openProduct}
        onHome={goHome}
        onShowAll={() => showCatalog()}
        onShowCategory={(category) => showCatalog({ category })}
      />
    );
  } else if (page === 'cart') {
    content = (
      <CartPage
        cart={cart}
        onOpenProduct={openProduct}
        onShowAll={() => showCatalog()}
        onHome={goHome}
        onCheckout={() => navigate('/checkout')}
      />
    );
  } else if (page === 'checkout') {
    content = <CheckoutPage cart={cart} onHome={goHome} onShowCart={() => navigate('/cart')} />;
  } else if (page === 'account') {
    content = <AccountPage onHome={goHome} />;
  } else {
    content = (
      <main className="wrap category-page">
        <h1>{t('notfound.title')}</h1>
        <button className="btn btn-dark" onClick={goHome}>
          {t('checkout.back')}
        </button>
      </main>
    );
  }

  return (
    <div className="site-shell">
      <Announcement onSignUp={() => navigate('/account')} />
      <Header
        cartCount={cart.count}
        search={search}
        onSearch={onSearch}
        navigate={navigate}
        onShowAll={() => showCatalog()}
        onShowSale={() => showCatalog({ onSale: true })}
        onShowStyle={(style) => showCatalog({ style })}
        onShowCategory={(category) => showCatalog({ category })}
      />
      {content}
      <Footer />
    </div>
  );
}
