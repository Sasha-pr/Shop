import { productTitle } from '../data/products';
import { useI18n } from '../i18n/useI18n';
import SafeImage from './SafeImage';
import Stars from './Stars';

export default function ProductCard({ product, onOpen }) {
  const { t } = useI18n();
  const name = productTitle(t, product);
  return (
    <button className="product-card" onClick={() => onOpen(product)}>
      <span className="product-image">
        <SafeImage src={product.image} alt={name} />
      </span>
      <b className="product-name">{name}</b>
      <span className="rating">
        <Stars value={product.rating} />
        <small>{product.rating}/5</small>
      </span>
      <span className="price">
        <b>${product.price}</b>
        {product.oldPrice && (
          <>
            <del>${product.oldPrice}</del>
            <em>-{product.discount}%</em>
          </>
        )}
      </span>
    </button>
  );
}
