import Breadcrumbs from '../components/Breadcrumbs';
import { IconTrash } from '../components/Icons';
import SafeImage from '../components/SafeImage';
import { productTitle } from '../data/products';
import { MAX_QTY } from '../hooks/useCart';
import { useI18n } from '../i18n/useI18n';

export default function CartPage({ cart, onOpenProduct, onShowAll, onHome, onCheckout }) {
  const { t } = useI18n();
  const { lines, subtotal, discount, delivery, total, promo } = cart;

  return (
    <main className="wrap cart-page">
      <Breadcrumbs
        items={[{ label: t('crumb.home'), onClick: onHome }, { label: t('crumb.cart') }]}
      />
      <h1>{t('cart.title')}</h1>
      <div className="cart-layout">
        <section className="cart-items">
          {lines.length ? (
            lines.map((item) => {
              const name = productTitle(t, item.product);
              return (
                <article className="cart-item" key={item.key}>
                  <button
                    className="cart-thumb"
                    aria-label={t('cart.open', { name })}
                    onClick={() => onOpenProduct(item.product)}
                  >
                    <SafeImage src={item.product.image} alt="" />
                  </button>
                  <div className="cart-product-info">
                    <b>{name}</b>
                    <small>{t('cart.size', { v: t(`size.${item.size}`) })}</small>
                    <small>{t('cart.color', { v: t(`color.${item.color}`) })}</small>
                    <strong>${item.product.price}</strong>
                  </div>
                  <div className="cart-item-actions">
                    <button
                      className="remove-item"
                      aria-label={t('cart.remove', { name })}
                      onClick={() => cart.remove(item.key)}
                    >
                      <IconTrash />
                    </button>
                    <div className="quantity">
                      <button
                        aria-label={t('pdp.decrease')}
                        disabled={item.qty <= 1}
                        onClick={() => cart.changeQty(item.key, -1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        aria-label={t('pdp.increase')}
                        disabled={item.qty >= MAX_QTY}
                        onClick={() => cart.changeQty(item.key, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="empty-state">
              {t('cart.empty')} <button onClick={onShowAll}>{t('cart.continue')}</button>
            </div>
          )}
        </section>

        <aside className="order-summary">
          <h3>{t('cart.summary')}</h3>
          <div>
            <span>{t('cart.subtotal')}</span>
            <b>${subtotal}</b>
          </div>
          <div>
            <span>{t('cart.discount', { n: cart.discountPercent })}</span>
            <b className="discount-value">{promo.applied ? `-$${discount}` : '-$0'}</b>
          </div>
          <div>
            <span>{t('cart.delivery')}</span>
            <b>${delivery}</b>
          </div>
          <hr />
          <div className="summary-total">
            <span>{t('cart.total')}</span>
            <b>${total}</b>
          </div>
          <form
            className="promo-row"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              cart.applyPromo(promo.code);
            }}
          >
            <input
              aria-label={t('cart.promoLabel')}
              aria-invalid={promo.error ? 'true' : undefined}
              maxLength={20}
              placeholder={t('cart.promo')}
              value={promo.code}
              onChange={(e) => cart.setPromoCode(e.target.value)}
            />
            <button className="btn btn-dark" disabled={!lines.length}>
              {t('cart.apply')}
            </button>
          </form>
          {promo.applied && (
            <small className="promo-success">
              {t('cart.promoOk', { n: cart.discountPercent })}
            </small>
          )}
          {promo.error && (
            <small className="promo-error" role="alert">
              {t(promo.error)}
            </small>
          )}
          <button
            className="btn btn-dark checkout-button"
            disabled={!lines.length}
            onClick={onCheckout}
          >
            {t('cart.checkout')}
          </button>
        </aside>
      </div>
    </main>
  );
}
