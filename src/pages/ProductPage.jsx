import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import FormField from '../components/FormField';
import { IconFilter } from '../components/Icons';
import ProductSection from '../components/ProductSection';
import ReviewCard from '../components/ReviewCard';
import SafeImage from '../components/SafeImage';
import Stars from '../components/Stars';
import { colorHex, colorOptions, lightColors, productTitle, products } from '../data/products';
import { productReviews } from '../data/reviews';
import { MAX_QTY } from '../hooks/useCart';
import { useForm } from '../hooks/useForm';
import { useI18n } from '../i18n/useI18n';
import { validateName, validateRating, validateReviewText } from '../utils/validators';

const TABS = [
  ['details', 'pdp.tab.details'],
  ['reviews', 'pdp.tab.reviews'],
  ['faq', 'pdp.tab.faq'],
];

const reviewValidators = { name: validateName, rating: validateRating, text: validateReviewText };

function ReviewForm({ onSubmit, onCancel }) {
  const { t } = useI18n();
  const form = useForm({ name: '', rating: '5', text: '' }, reviewValidators);

  const submit = (e) => {
    e.preventDefault();
    if (!form.validate()) return;
    onSubmit({
      id: `custom-${Date.now()}`,
      custom: true,
      name: form.values.name.trim(),
      text: form.values.text.trim(),
      rating: Number(form.values.rating),
      date: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <form className="review-form" onSubmit={submit} noValidate>
      <FormField
        label={t('reviews.formName')}
        maxLength={40}
        autoComplete="name"
        error={form.error('name')}
        {...form.bind('name')}
      />
      <div className="field">
        <select aria-label={t('reviews.formRating')} {...form.bind('rating')}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {'★'.repeat(n)} ({n}/5)
            </option>
          ))}
        </select>
      </div>
      <FormField
        as="textarea"
        rows={4}
        label={t('reviews.formText')}
        maxLength={600}
        error={form.error('text')}
        {...form.bind('text')}
      />
      <div className="review-form-actions">
        <button className="btn btn-dark">{t('reviews.submit')}</button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          {t('reviews.cancel')}
        </button>
      </div>
    </form>
  );
}

function Reviews() {
  const { t } = useI18n();
  const [order, setOrder] = useState('latest');
  const [showAll, setShowAll] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [added, setAdded] = useState([]);
  const [thanks, setThanks] = useState(false);

  const all = [...added, ...productReviews];
  const sorted = [...all].sort((a, b) =>
    order === 'latest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
  );

  return (
    <section className="reviews-section">
      <div className="reviews-heading">
        <b>
          {t('reviews.all')} <small>({all.length})</small>
        </b>
        <div>
          <button
            type="button"
            className="filter-chip"
            aria-label={t('reviews.sort')}
            onClick={() => setOrder((o) => (o === 'latest' ? 'oldest' : 'latest'))}
          >
            <IconFilter />
          </button>
          <select
            aria-label={t('reviews.sort')}
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="latest">{t('reviews.latest')}</option>
            <option value="oldest">{t('reviews.oldest')}</option>
          </select>
          <button
            className="btn btn-dark"
            onClick={() => {
              setFormOpen(!formOpen);
              setThanks(false);
            }}
          >
            {t('reviews.write')}
          </button>
        </div>
      </div>
      {formOpen && (
        <ReviewForm
          onSubmit={(review) => {
            setAdded((list) => [review, ...list]);
            setFormOpen(false);
            setThanks(true);
          }}
          onCancel={() => setFormOpen(false)}
        />
      )}
      {thanks && (
        <p className="promo-success" role="status">
          {t('reviews.thanks')}
        </p>
      )}
      <div className="reviews-grid">
        {sorted.slice(0, showAll ? sorted.length : 6).map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
      {sorted.length > 6 && (
        <button className="btn btn-outline view-all" onClick={() => setShowAll(!showAll)}>
          {showAll ? t('reviews.less') : t('reviews.more')}
        </button>
      )}
    </section>
  );
}

export default function ProductPage({
  product,
  onAddToCart,
  onOpenProduct,
  onHome,
  onShowCategory,
  onShowAll,
}) {
  const { t } = useI18n();
  const [imageIndex, setImageIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState('Large');
  const [color, setColor] = useState(product.color);
  const [tab, setTab] = useState('reviews');

  const name = productTitle(t, product);
  const gallery = product.images?.length ? product.images : [product.image];
  const related = product.related?.length
    ? product.related.map((id) => products.find((p) => p.id === id)).filter(Boolean)
    : [
        ...products.filter((p) => p.id !== product.id && p.category === product.category),
        ...products.filter((p) => p.id !== product.id && p.category !== product.category),
      ].slice(0, 4);

  return (
    <main className="wrap product-page">
      <Breadcrumbs
        items={[
          { label: t('crumb.home'), onClick: onHome },
          { label: t('crumb.shop'), onClick: onShowAll },
          { label: t('crumb.men'), onClick: onShowAll },
          { label: t(`cat.${product.category}`), onClick: () => onShowCategory(product.category) },
        ]}
      />
      <div className="product-detail">
        <div className="gallery">
          <div className="thumbs">
            {gallery.map((src, i) => (
              <button
                key={src}
                aria-label={t('pdp.view', { n: i + 1 })}
                className={imageIndex === i ? 'thumb-active' : ''}
                onClick={() => setImageIndex(i)}
              >
                <SafeImage src={src} alt="" />
              </button>
            ))}
          </div>
          <div className="main-product-image">
            <SafeImage src={gallery[imageIndex]} alt={name} loading="eager" />
          </div>
        </div>
        <div className="product-info">
          <h1>{name.toUpperCase()}</h1>
          <div className="rating large-rating">
            <Stars value={product.rating} />
            <small>{product.rating}/5</small>
          </div>
          <div className="detail-price">
            <b>${product.price}</b>
            {product.oldPrice && (
              <>
                <del>${product.oldPrice}</del>
                <em>-{product.discount}%</em>
              </>
            )}
          </div>
          <p className="product-description">{t(`desc.${product.category}`)}</p>
          <div className="detail-option">
            <label>{t('pdp.colors')}</label>
            <div className="swatches">
              {colorOptions(product).map((c) => (
                <button
                  key={c}
                  title={t(`color.${c}`)}
                  aria-label={t(`color.${c}`)}
                  aria-pressed={color === c}
                  style={{ background: colorHex[c] }}
                  className={`${color === c ? 'swatch-active' : ''} ${lightColors.has(c) ? 'light' : ''}`}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>
          <div className="detail-option">
            <label>{t('pdp.size')}</label>
            <div className="size-options detail-sizes">
              {(product.pdpSizes ?? product.sizes).map((s) => (
                <button key={s} className={size === s ? 'selected' : ''} onClick={() => setSize(s)}>
                  {t(`size.${s}`)}
                </button>
              ))}
            </div>
          </div>
          <div className="buy-row">
            <div className="quantity">
              <button
                aria-label={t('pdp.decrease')}
                disabled={qty <= 1}
                onClick={() => setQty(qty - 1)}
              >
                −
              </button>
              <span>{qty}</span>
              <button
                aria-label={t('pdp.increase')}
                title={qty >= MAX_QTY ? t('pdp.maxQty', { n: MAX_QTY }) : undefined}
                disabled={qty >= MAX_QTY}
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>
            <button className="btn btn-dark" onClick={() => onAddToCart(product, qty, size, color)}>
              {t('pdp.add')}
            </button>
          </div>
        </div>
      </div>

      <div className="product-tabs">
        {TABS.map(([id, key]) => (
          <button key={id} className={tab === id ? 'tab-active' : ''} onClick={() => setTab(id)}>
            {t(key)}
          </button>
        ))}
      </div>
      {tab === 'reviews' ? (
        <Reviews />
      ) : (
        <div className="tab-content">
          <h3>{t(tab === 'faq' ? 'pdp.tab.faq' : 'pdp.tab.details')}</h3>
          <p>{tab === 'faq' ? t('pdp.faq') : t(`desc.${product.category}`)}</p>
        </div>
      )}

      <ProductSection title={t('pdp.related')} items={related} onOpen={onOpenProduct} />
    </main>
  );
}
