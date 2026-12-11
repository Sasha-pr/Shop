import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { IconClose } from './Icons';

export default function Announcement({ onSignUp }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="announcement">
      <span>
        {t('announce.text')}{' '}
        <button onClick={onSignUp}>{t('announce.signUp')}</button>
      </span>
      <button
        className="announcement-close"
        aria-label={t('announce.close')}
        onClick={() => setOpen(false)}
      >
        <IconClose />
      </button>
    </div>
  );
}
