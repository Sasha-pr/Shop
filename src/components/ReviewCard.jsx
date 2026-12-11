import { useI18n } from '../i18n/useI18n';
import Stars from './Stars';

export default function ReviewCard({ review }) {
  const { t, lang } = useI18n();
  const name = review.custom ? review.name : t(`who.${review.id}`);
  const text = review.custom ? review.text : t(`review.${review.id}`);
  const date = review.date
    ? new Date(`${review.date}T12:00:00`).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <article className="review-card">
      <button type="button" className="review-menu" aria-label={t('reviews.menu')}>
        ⋯
      </button>
      <div className="rating stars-only">
        <Stars value={review.rating} />
      </div>
      <b>
        {name} <span className="verified">✓</span>
      </b>
      <p>{text}</p>
      {date && <small>{t('reviews.posted', { date })}</small>}
    </article>
  );
}
