import { useState } from 'react';
import FormField from '../components/FormField';
import { useForm } from '../hooks/useForm';
import { useI18n } from '../i18n/useI18n';
import {
  validateCity,
  validateEmail,
  validateName,
  validatePostal,
  validateStreet,
} from '../utils/validators';

const validators = {
  name: validateName,
  email: validateEmail,
  street: validateStreet,
  city: validateCity,
  postal: validatePostal,
};

export default function CheckoutPage({ cart, onHome, onShowCart }) {
  const { t, plural } = useI18n();
  const [done, setDone] = useState(false);
  const form = useForm({ name: '', email: '', street: '', city: '', postal: '' }, validators);

  const submit = (e) => {
    e.preventDefault();
    if (!form.validate()) {
      // Move focus to the first invalid field so keyboard/screen-reader users see why nothing happened.
      e.currentTarget.elements[form.firstInvalid()]?.focus();
      return;
    }
    cart.clear();
    setDone(true);
  };

  if (done || !cart.lines.length) {
    return (
      <main className="wrap checkout-page">
        <h1>{t('checkout.title')}</h1>
        <div className="checkout-success">
          {done ? (
            <>
              <h2>{t('checkout.thanks')}</h2>
              <p>{t('checkout.placed')}</p>
              <button className="btn btn-dark" onClick={onHome}>
                {t('checkout.back')}
              </button>
            </>
          ) : (
            <>
              <p>{t('cart.empty')}</p>
              <button className="btn btn-dark" onClick={onShowCart}>
                {t('checkout.backCart')}
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="wrap checkout-page">
      <h1>{t('checkout.title')}</h1>
      {/* noValidate: the browser's own bubbles are English-only; we show translated inline errors. */}
      <form className="checkout-box" onSubmit={submit} noValidate>
        <div>
          <h3>{t('checkout.shipping')}</h3>
          <FormField
            label={t('checkout.name')}
            autoComplete="name"
            maxLength={60}
            error={form.error('name')}
            {...form.bind('name')}
          />
          <FormField
            label={t('checkout.email')}
            type="email"
            autoComplete="email"
            maxLength={100}
            error={form.error('email')}
            {...form.bind('email')}
          />
          <FormField
            label={t('checkout.street')}
            autoComplete="street-address"
            maxLength={100}
            error={form.error('street')}
            {...form.bind('street')}
          />
          <div className="checkout-two">
            <FormField
              label={t('checkout.city')}
              autoComplete="address-level2"
              maxLength={60}
              error={form.error('city')}
              {...form.bind('city')}
            />
            <FormField
              label={t('checkout.postal')}
              autoComplete="postal-code"
              inputMode="numeric"
              maxLength={6}
              error={form.error('postal')}
              {...form.bind('postal')}
            />
          </div>
        </div>
        <aside>
          <h3>{t('checkout.orderTotal')}</h3>
          <b>${cart.total}</b>
          <p>{plural('cart.items', cart.count)}</p>
          <button className="btn btn-dark">{t('checkout.place')}</button>
        </aside>
      </form>
    </main>
  );
}
