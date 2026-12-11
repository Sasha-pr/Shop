import { useEffect, useRef, useState } from 'react';
import { categories, dressStyles } from '../data/products';
import { useI18n } from '../i18n/useI18n';
import { IconCart, IconSearch, IconUser } from './Icons';

export default function Header({
  cartCount,
  search,
  onSearch,
  navigate,
  onShowSale,
  onShowAll,
  onShowStyle,
  onShowCategory,
}) {
  const { t, plural, toggleLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const shopRef = useRef(null);

  const go = (fn) => () => {
    fn();
    setMenuOpen(false);
    setShopOpen(false);
    setMobileSearch(false);
  };

  useEffect(() => {
    const onDoc = (e) => {
      if (shopRef.current && !shopRef.current.contains(e.target)) setShopOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  return (
    <header className="header wrap">
      <button
        className="hamburger"
        aria-label={t('nav.menu')}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>
      <button className="logo" onClick={go(() => navigate('/'))}>
        SHOP.CO
      </button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <div className="shop-menu" ref={shopRef}>
          <button
            className="shop-trigger"
            aria-expanded={shopOpen}
            onClick={() => setShopOpen((v) => !v)}
          >
            {t('nav.shop')} <span className="nav-caret">▾</span>
          </button>
          {shopOpen && (
            <div className="shop-dropdown">
              <button onClick={go(onShowAll)}>{t('catalog.all')}</button>
              {dressStyles.map((s) => (
                <button key={s} onClick={go(() => onShowStyle(s))}>
                  {t(`style.${s}`)}
                </button>
              ))}
              {categories.map((c) => (
                <button key={c} onClick={go(() => onShowCategory(c))}>
                  {t(`cat.${c}`)}
                </button>
              ))}
            </div>
          )}
        </div>
        <button onClick={go(onShowSale)}>{t('nav.onSale')}</button>
        <button onClick={go(() => navigate('/', 'new-arrivals'))}>{t('nav.newArrivals')}</button>
        <button onClick={go(() => navigate('/', 'brands'))}>{t('nav.brands')}</button>
      </nav>
      <div className={`search-box ${mobileSearch ? 'search-open' : ''}`}>
        <span aria-hidden="true">
          <IconSearch />
        </span>
        <input
          type="search"
          maxLength={60}
          aria-label={t('nav.searchLabel')}
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={t('nav.search')}
        />
      </div>
      <div className="header-actions">
        <button
          className="mobile-search-toggle"
          aria-label={t('nav.searchLabel')}
          onClick={() => setMobileSearch((v) => !v)}
        >
          <IconSearch />
        </button>
        <button
          className="lang-switch"
          onClick={toggleLang}
          aria-label={t('lang.switch')}
          title={t('lang.switch')}
        >
          {t('lang.other')}
        </button>
        <button onClick={() => navigate('/cart')} aria-label={plural('cart.count', cartCount)}>
          <IconCart />
          {cartCount > 0 && <i>{cartCount}</i>}
        </button>
        <button onClick={() => navigate('/account')} aria-label={t('nav.account')}>
          <IconUser />
        </button>
      </div>
    </header>
  );
}
