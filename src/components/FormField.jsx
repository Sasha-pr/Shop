import { useId } from 'react';
import { useI18n } from '../i18n/useI18n';

// Input + accessible error message. `error` is a translation key (or '').
export default function FormField({ label, error, as: Tag = 'input', ...inputProps }) {
  const { t } = useI18n();
  const errorId = useId();
  return (
    <div className="field">
      <Tag
        aria-label={label}
        placeholder={label}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <small className="field-error" id={errorId} role="alert">
          {t(error)}
        </small>
      )}
    </div>
  );
}
