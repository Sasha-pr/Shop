import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { IconChevron, IconFilter } from '../components/Icons';
import ProductCard from '../components/ProductCard';
import {
  allSizes,
  categories,
  colorHex,
  dressStyles,
  lightColors,
  products,
} from '../data/products';
import { useI18n } from '../i18n/useI18n';
import {
  DEFAULT_FILTERS,
  PAGE_SIZE,
  PRICE_MAX,
  PRICE_MIN,
  filterProducts,
  pageNumbers,
} from '../utils/catalog';

const toggle = (current, value) => (current === value ? '' : value);

function PriceRange({ minPrice, maxPrice, onChange }) {
  const { t } = useI18n();
  const setMin = (v) => onChange({ minPrice: Math.min(Number(v), maxPrice - 10) });
  const setMax = (v) => onChange({ maxPrice: Math.max(Number(v), minPrice + 10) });
  const left = ((minPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const right = ((maxPrice - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  return (
    <div className="price-range">
      <div className="range-track" style={{ '--left': `${left}%`, '--right': `${right}%` }}>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step="10"
          aria-label={t('filter.minPrice')}
          value={minPrice}
          onChange={(e) => setMin(e.target.value)}
        />
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step="10"
          aria-label={t('filter.maxPrice')}
          value={maxPrice}
          onChange={(e) => setMax(e.target.value)}
        />
      </div>
      <div className="range-labels">
        <span>${minPrice}</span>
        <span>${maxPrice}</span>
      </div>
    </div>
  );
}

function FilterPanel({ draft, update, onApply }) {
  const { t } = useI18n();
  const [open, setOpen] = useState({ price: true, colors: true, size: true, style: true });
  const flip = (key) => setOpen((o) => ({ ...o, [key]: !o[key] }));

  return (
    <>
      <div className="filter-group">
        {categories.map((c) => (
          <button
            key={c}
            className={draft.category === c ? 'active-filter' : ''}
            onClick={() => update({ category: toggle(draft.category, c) })}
          >
            {t(`cat.${c}`)}
            <IconChevron />
          </button>
        ))}
      </div>
      <div className="filter-group">
        <button className="filter-toggle" onClick={() => flip('price')}>
          <b>{t('filter.price')}</b>
          <IconChevron down={open.price} />
        </button>
        {open.price && (
          <PriceRange minPrice={draft.minPrice} maxPrice={draft.maxPrice} onChange={update} />
        )}
      </div>
      <div className="filter-group">
        <button className="filter-toggle" onClick={() => flip('colors')}>
          <b>{t('filter.colors')}</b>
          <IconChevron down={open.colors} />
        </button>
        {open.colors && (
          <div className="color-options">
            {Object.entries(colorHex).map(([name, hex]) => (
              <button
                key={name}
                title={t(`color.${name}`)}
                aria-label={t(`color.${name}`)}
                aria-pressed={draft.color === name}
                style={{ background: hex }}
                className={`${draft.color === name ? 'chosen' : ''} ${lightColors.has(name) ? 'light' : ''}`}
                onClick={() => update({ color: toggle(draft.color, name) })}
              />
            ))}
          </div>
        )}
      </div>
      <div className="filter-group">
        <button className="filter-toggle" onClick={() => flip('size')}>
          <b>{t('filter.size')}</b>
          <IconChevron down={open.size} />
        </button>
        {open.size && (
          <div className="size-options">
            {allSizes.map((s) => (
              <button
                key={s}
                className={draft.size === s ? 'selected' : ''}
                onClick={() => update({ size: toggle(draft.size, s) })}
              >
                {t(`size.${s}`)}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="filter-group">
        <button className="filter-toggle" onClick={() => flip('style')}>
          <b>{t('filter.style')}</b>
          <IconChevron down={open.style} />
        </button>
        {open.style &&
          dressStyles.map((s) => (
            <button
              key={s}
              className={draft.style === s ? 'active-filter' : ''}
              onClick={() => update({ style: toggle(draft.style, s) })}
            >
              {t(`style.${s}`)}
              <IconChevron />
            </button>
          ))}
      </div>
      <button className="btn btn-dark apply-filter" onClick={onApply}>
        {t('filter.apply')}
      </button>
    </>
  );
}

export default function CategoryPage({ filters, setFilters, search, onOpenProduct, onHome }) {
  const { t } = useI18n();
  const [requestedPage, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const apply = (next) => {
    setFilters(next);
    setDrawerOpen(false);
    setPage(1);
  };
  const update = (patch) => apply({ ...filters, ...patch });

  const results = filterProducts(products, filters, search, (p) =>
    t(`product.${p.nameKey ?? p.id}`),
  );
  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(requestedPage, pageCount);
  const from = (page - 1) * PAGE_SIZE;
  const visible = results.slice(from, from + PAGE_SIZE);

  const title = filters.style
    ? t(`style.${filters.style}`)
    : filters.category
      ? t(`cat.${filters.category}`)
      : filters.onSale
        ? t('catalog.sale')
        : t('catalog.all');

  return (
    <main className="wrap category-page">
      <Breadcrumbs
        items={[
          { label: t('crumb.home'), onClick: onHome },
          { label: t('crumb.shop'), onClick: () => apply({ ...DEFAULT_FILTERS }) },
          { label: title },
        ]}
      />
      <div className="category-layout">
        <aside className="filters desktop-filters">
          <div className="filter-title">
            {t('filter.title')} <IconFilter />
          </div>
          <FilterPanel draft={filters} update={update} onApply={() => setDrawerOpen(false)} />
        </aside>
        <section className="catalog">
          <div className="catalog-heading">
            <h2>{title}</h2>
            <div>
              <span>
                {results.length
                  ? t('catalog.showing', {
                      from: from + 1,
                      to: from + visible.length,
                      total: results.length,
                    })
                  : t('catalog.none')}
              </span>
              <label>
                {t('catalog.sortBy')}{' '}
                <select
                  value={filters.sort}
                  onChange={(e) => apply({ ...filters, sort: e.target.value })}
                >
                  <option value="popular">{t('sort.popular')}</option>
                  <option value="priceAsc">{t('sort.priceAsc')}</option>
                  <option value="priceDesc">{t('sort.priceDesc')}</option>
                </select>
              </label>
              <button
                className="mobile-filter-button"
                aria-label={t('filter.open')}
                onClick={() => setDrawerOpen(true)}
              >
                <IconFilter />
              </button>
            </div>
          </div>
          <div className="product-grid catalog-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={onOpenProduct} />
            ))}
          </div>
          {!results.length && <p className="empty-state">{t('catalog.empty')}</p>}
          {pageCount > 1 && (
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                {t('page.prev')}
              </button>
              <div className="page-list">
                {pageNumbers(page, pageCount).map((n, i) =>
                  n === '…' ? (
                    <span key={`e${i}`} className="page-ellipsis">
                      …
                    </span>
                  ) : n === page ? (
                    <span key={n} className="current-page">
                      {n}
                    </span>
                  ) : (
                    <button key={n} onClick={() => setPage(n)}>
                      {n}
                    </button>
                  ),
                )}
              </div>
              <button disabled={page === pageCount} onClick={() => setPage(page + 1)}>
                {t('page.next')}
              </button>
            </div>
          )}
        </section>
      </div>
      {drawerOpen && (
        <div className="filter-overlay" onClick={() => setDrawerOpen(false)}>
          <div className="filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-heading">
              {t('filter.title')}{' '}
              <button aria-label={t('filter.close')} onClick={() => setDrawerOpen(false)}>
                ×
              </button>
            </div>
            <FilterPanel draft={filters} update={update} onApply={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}
    </main>
  );
}
