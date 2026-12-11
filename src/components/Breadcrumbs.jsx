import { useI18n } from '../i18n/useI18n';

// items: [{ label, onClick? }] — items without onClick are plain text (current page).
export default function Breadcrumbs({ items }) {
  const { t } = useI18n();
  return (
    <nav className="breadcrumbs" aria-label={t('nav.breadcrumb')}>
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' › '}
          {item.onClick ? <button onClick={item.onClick}>{item.label}</button> : item.label}
        </span>
      ))}
    </nav>
  );
}
