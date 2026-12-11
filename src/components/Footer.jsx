import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { validateEmail } from '../utils/validators';
import { IconFacebook, IconGithub, IconInstagram, IconMail, IconTwitter } from './Icons';

const columns = [
  ['footer.company', 'footer.about.l', 'footer.features', 'footer.works', 'footer.career'],
  ['footer.help', 'footer.support', 'footer.delivery', 'footer.terms', 'footer.privacy'],
  ['footer.faq', 'footer.account', 'footer.manage', 'footer.orders', 'footer.payments'],
  ['footer.resources', 'footer.ebooks', 'footer.tutorial', 'footer.blog', 'footer.youtube'],
];

const socials = [
  { label: 'Twitter', Icon: IconTwitter },
  { label: 'Facebook', Icon: IconFacebook, dark: true },
  { label: 'Instagram', Icon: IconInstagram },
  { label: 'GitHub', Icon: IconGithub },
];

export default function Footer() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const error = touched ? validateEmail(email) : '';

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!validateEmail(email)) setSubscribed(true);
  };

  return (
    <>
      <section className="newsletter wrap" id="newsletter">
        <h2>
          {t('news.title1')}
          <br />
          {t('news.title2')}
        </h2>
        <form onSubmit={submit} noValidate>
          <label className="news-input">
            <IconMail />
            <input
              type="email"
              autoComplete="email"
              maxLength={100}
              aria-label={t('checkout.email')}
              aria-invalid={error ? 'true' : undefined}
              placeholder={t('news.placeholder')}
              value={email}
              disabled={subscribed}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
            />
          </label>
          <button disabled={subscribed}>{subscribed ? t('news.done') : t('news.button')}</button>
          {error && (
            <small className="field-error newsletter-error" role="alert">
              {t(error)}
            </small>
          )}
        </form>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-columns">
            <div className="footer-about">
              <button
                className="logo"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                SHOP.CO
              </button>
              <p>{t('footer.about')}</p>
              <div className="socials">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    className={s.dark ? 'social-dark' : ''}
                    href="#top"
                    title={s.label}
                    aria-label={s.label}
                    onClick={(e) => e.preventDefault()}
                  >
                    <s.Icon />
                  </a>
                ))}
              </div>
            </div>
            {columns.map(([title, ...links]) => (
              <div className="footer-links" key={title}>
                <b>{t(title)}</b>
                {links.map((key) => (
                  <a href="#top" key={key} onClick={(e) => e.preventDefault()}>
                    {t(key)}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>{t('footer.rights', { year: new Date().getFullYear() })}</span>
            <div className="payments">
              <b>Visa</b>
              <b>Mastercard</b>
              <b>PayPal</b>
              <b>Apple Pay</b>
              <b>G Pay</b>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
