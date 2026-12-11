import { useState } from 'react';
import FormField from '../components/FormField';
import { useForm } from '../hooks/useForm';
import { useI18n } from '../i18n/useI18n';
import { validateEmail, validateName } from '../utils/validators';

const loginValidators = {
  email: validateEmail,
  password: (v) => ((v ?? '').trim().length >= 6 ? '' : 'err.password'),
};

const registerValidators = {
  name: validateName,
  email: validateEmail,
  password: (v) => ((v ?? '').trim().length >= 6 ? '' : 'err.password'),
};

export default function AccountPage({ onHome }) {
  const { t } = useI18n();
  const [mode, setMode] = useState('login');
  const [done, setDone] = useState('');
  const login = useForm({ email: '', password: '' }, loginValidators);
  const register = useForm({ name: '', email: '', password: '' }, registerValidators);
  const form = mode === 'login' ? login : register;

  const submit = (e) => {
    e.preventDefault();
    if (!form.validate()) {
      e.currentTarget.elements[form.firstInvalid()]?.focus();
      return;
    }
    setDone(mode === 'login' ? t('account.loggedIn') : t('account.registered'));
  };

  return (
    <main className="wrap account-page">
      <h1>{mode === 'login' ? t('account.login') : t('account.register')}</h1>
      {done ? (
        <div className="checkout-success">
          <h2>{done}</h2>
          <p>{t('account.demo')}</p>
          <button className="btn btn-dark" onClick={onHome}>
            {t('checkout.back')}
          </button>
        </div>
      ) : (
        <form className="account-box" onSubmit={submit} noValidate>
          {mode === 'register' && (
            <FormField
              label={t('checkout.name')}
              autoComplete="name"
              maxLength={60}
              error={form.error('name')}
              {...form.bind('name')}
            />
          )}
          <FormField
            label={t('checkout.email')}
            type="email"
            autoComplete="email"
            maxLength={100}
            error={form.error('email')}
            {...form.bind('email')}
          />
          <FormField
            label={t('account.password')}
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            maxLength={80}
            error={form.error('password')}
            {...form.bind('password')}
          />
          <button className="btn btn-dark">{mode === 'login' ? t('account.login') : t('account.register')}</button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login');
              login.reset();
              register.reset();
            }}
          >
            {mode === 'login' ? t('account.needAccount') : t('account.haveAccount')}
          </button>
        </form>
      )}
    </main>
  );
}
