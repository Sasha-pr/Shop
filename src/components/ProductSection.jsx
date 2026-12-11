import { useI18n } from '../i18n/useI18n';
import ProductCard from './ProductCard';

export default function ProductSection({ id, title, items, onOpen, onViewAll }) {
  const { t } = useI18n();
  return (
    <section className="product-section wrap" id={id}>
      <h2>{title}</h2>
      <div className="product-grid">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={onOpen} />
        ))}
      </div>
      {onViewAll && (
        <button className="btn btn-outline view-all" onClick={onViewAll}>
          {t('home.viewAll')}
        </button>
      )}
    </section>
  );
}
