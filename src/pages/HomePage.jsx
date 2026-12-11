import { useState } from 'react';
import ProductSection from '../components/ProductSection';
import ReviewCard from '../components/ReviewCard';
import SafeImage from '../components/SafeImage';
import { dressImages, heroImage, products } from '../data/products';
import { customerReviews } from '../data/reviews';
import { useI18n } from '../i18n/useI18n';

const dressTiles = ['Casual', 'Formal', 'Party', 'Gym'];
const brands = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein'];

export default function HomePage({ onOpenProduct, onShowAll, onShowStyle }) {
  const { t } = useI18n();
  const [start, setStart] = useState(0);
  const total = customerReviews.length;
  const visible = [0, 1, 2].map((i) => customerReviews[(start + i) % total]);

  return (
    <>
      <section className="hero">
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <h1>
              {t('home.hero1')}
              <br />
              {t('home.hero2')}
              <br />
              {t('home.hero3')}
            </h1>
            <p>{t('home.heroText')}</p>
            <button className="btn btn-dark" onClick={onShowAll}>
              {t('home.shopNow')}
            </button>
            <div className="stats">
              <div>
                <b>200+</b>
                <span>{t('home.stat1')}</span>
              </div>
              <div>
                <b>2,000+</b>
                <span>{t('home.stat2')}</span>
              </div>
              <div>
                <b>30,000+</b>
                <span>{t('home.stat3')}</span>
              </div>
            </div>
          </div>
          <div className="hero-model">
            <SafeImage src={heroImage} alt={t('home.heroAlt')} loading="eager" />
            <span className="sparkle sparkle-one">✦</span>
            <span className="sparkle sparkle-two">✦</span>
          </div>
        </div>
      </section>

      <div className="brand-strip" id="brands">
        <div className="wrap brands">
          {brands.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>

      <ProductSection
        id="new-arrivals"
        title={t('home.newArrivals')}
        items={products.slice(0, 4)}
        onOpen={onOpenProduct}
        onViewAll={onShowAll}
      />
      <ProductSection
        title={t('home.topSelling')}
        items={products.slice(4, 8)}
        onOpen={onOpenProduct}
        onViewAll={onShowAll}
      />

      <section className="dress wrap">
        <h2>{t('home.browseStyle')}</h2>
        <div className="dress-grid">
          {dressTiles.map((title) => (
            <button
              key={title}
              className={`dress-tile dress-${title.toLowerCase()}`}
              onClick={() => onShowStyle(title)}
            >
              <b>{t(`style.${title}`)}</b>
              <SafeImage src={dressImages[title]} alt={t(`style.${title}`)} />
            </button>
          ))}
        </div>
      </section>

      <section className="customers wrap">
        <div className="section-heading">
          <h2>{t('home.customers')}</h2>
          <div>
            <button
              aria-label={t('home.prevReviews')}
              onClick={() => setStart((start + total - 1) % total)}
            >
              ←
            </button>
            <button
              aria-label={t('home.nextReviews')}
              onClick={() => setStart((start + 1) % total)}
            >
              →
            </button>
          </div>
        </div>
        <div className="review-row">
          {visible.map((r) => (
            <ReviewCard key={`${start}-${r.id}`} review={r} />
          ))}
        </div>
      </section>
    </>
  );
}
