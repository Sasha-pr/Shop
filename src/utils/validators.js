// Every validator returns '' when the value is valid, otherwise a translation key
// for the error message. That keeps validation independent of the UI language.

const LETTERS_ONLY = /^[\p{L}][\p{L}\s'’.-]*$/u;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const POSTAL = /^\d{5,6}$/;

const text = (v) => (v ?? '').trim();

export const validateName = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  if (s.length < 2) return 'err.nameShort';
  return LETTERS_ONLY.test(s) ? '' : 'err.nameInvalid';
};

export const validateEmail = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  return EMAIL.test(s) ? '' : 'err.email';
};

export const validateStreet = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  return s.length >= 5 ? '' : 'err.street';
};

export const validateCity = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  return s.length >= 2 && LETTERS_ONLY.test(s) ? '' : 'err.city';
};

export const validatePostal = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  return POSTAL.test(s) ? '' : 'err.postal';
};

export const validatePromo = (v) => (text(v) ? '' : 'err.promoEmpty');

export const validateReviewText = (v) => {
  const s = text(v);
  if (!s) return 'err.required';
  if (s.length < 10) return 'err.reviewShort';
  return s.length > 500 ? 'err.reviewLong' : '';
};

export const validateRating = (v) => (Number(v) >= 1 && Number(v) <= 5 ? '' : 'err.rating');
