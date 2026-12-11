import { useState } from 'react';

/**
 * Tiny form helper.
 *  - validators: { fieldName: (value) => '' | errorKey }  (define it at module level)
 *  - errors are computed from the values on every render, so they can't go stale
 *  - an error is only *shown* after the field was blurred or a submit was attempted
 */
export function useForm(initial, validators) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});

  const errors = Object.fromEntries(
    Object.entries(validators).map(([name, validate]) => [name, validate(values[name])]),
  );

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
  });

  return {
    values,
    bind,
    error: (name) => (touched[name] ? errors[name] : ''),
    /** Name of the first field that currently fails validation, or undefined. */
    firstInvalid: () => Object.keys(errors).find((name) => errors[name]),
    /** Marks everything as touched; returns true when the form is valid. */
    validate: () => {
      setTouched(Object.fromEntries(Object.keys(validators).map((k) => [k, true])));
      return Object.values(errors).every((e) => !e);
    },
    reset: () => {
      setValues(initial);
      setTouched({});
    },
  };
}
