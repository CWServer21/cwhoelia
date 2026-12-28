'use client';

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Icon } from '@/components/icon';
import {
  LEAD_RULES,
  readLead,
  validateLead,
  type LeadErrors,
  type LeadKind,
} from './lead-rules';
import { submitLead, type LeadState } from './submit-lead';

type FieldDef = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea';
  inputMode?: 'numeric';
  autoComplete?: string;
  placeholder?: string;
  full?: boolean;
};

const FIELDS: Record<LeadKind, FieldDef[]> = {
  demo: [
    { name: 'name', label: 'Full name', autoComplete: 'name' },
    { name: 'hotel', label: 'Hotel name', autoComplete: 'organization' },
    {
      name: 'rooms',
      label: 'Number of rooms',
      inputMode: 'numeric',
      placeholder: 'e.g. 40',
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      autoComplete: 'tel',
      placeholder: '+880 1XXX XXXXXX',
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      autoComplete: 'email',
      placeholder: 'you@hotel.com',
      full: true,
    },
  ],
  contact: [
    { name: 'name', label: 'Full name', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    {
      name: 'phone',
      label: 'Phone',
      type: 'tel',
      autoComplete: 'tel',
      placeholder: '+880 1XXX XXXXXX',
    },
    { name: 'subject', label: 'Subject' },
  ],
};

const MESSAGE: Record<LeadKind, FieldDef> = {
  demo: {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    full: true,
    placeholder: 'Tell us about your property, outlets and what you need.',
  },
  contact: { name: 'message', label: 'Message', type: 'textarea', full: true },
};

const IDLE: LeadState = { status: 'idle', errors: {}, values: {} };

export function LeadForm({
  kind,
  products = [],
  submitLabel,
  successTitle,
  successText,
}: {
  kind: LeadKind;
  products?: string[];
  submitLabel: string;
  successTitle: string;
  successText: string;
}) {
  const [state, action, pending] = useActionState(
    submitLead.bind(null, kind),
    IDLE
  );
  const [clientErrors, setClientErrors] = useState<LeadErrors | null>(null);
  const success = useRef<HTMLDivElement>(null);
  const errors = clientErrors ?? state.errors;
  const hasErrors = Object.keys(errors).length > 0;

  useEffect(() => {
    if (state.status === 'sent') success.current?.focus();
  }, [state.status]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const found = validateLead(kind, readLead(kind, new FormData(form)));
    const firstInvalid = Object.keys(found)[0];
    setClientErrors(firstInvalid ? found : null);
    if (firstInvalid) {
      event.preventDefault();
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
  }

  if (state.status === 'sent') {
    return (
      <div className="form-msg" ref={success} tabIndex={-1} role="status">
        <span className="ico gr">
          <Icon name="check" weight={2} />
        </span>
        <h3>{successTitle}</h3>
        <p className="lead">{successText}</p>
      </div>
    );
  }

  const renderField = ({ name, label, full, type, ...input }: FieldDef) => {
    const id = `${kind}-${name}`;
    const error = errors[name];
    const shared = {
      id,
      name,
      required: LEAD_RULES[kind][name]?.required,
      defaultValue: state.values[name],
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${id}-error` : undefined,
      ...input,
    };
    return (
      <div
        key={name}
        className={`field ${full ? 'full' : ''} ${error ? 'invalid' : ''}`}
      >
        <label htmlFor={id}>
          {label} {shared.required && <i aria-hidden="true">*</i>}
        </label>
        {type === 'textarea' ? (
          <textarea {...shared} />
        ) : (
          <input type={type ?? 'text'} {...shared} />
        )}
        {error && (
          <span className="err" id={`${id}-error`}>
            {error}
          </span>
        )}
      </div>
    );
  };

  return (
    <form action={action} onSubmit={onSubmit} noValidate aria-busy={pending}>
      {(hasErrors || state.status === 'failed') && (
        <div className="form-alert" role="alert">
          {hasErrors
            ? 'Please check the highlighted fields.'
            : 'Sorry, something went wrong. Please try again or call us.'}
        </div>
      )}
      <div className="form-grid">
        {FIELDS[kind].map(renderField)}
        {products.length > 0 && (
          <fieldset className="field full">
            <legend>Products of interest</legend>
            <div className="checks">
              {products.map((product) => (
                <label key={product}>
                  <input type="checkbox" name="products" value={product} />{' '}
                  {product}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {renderField(MESSAGE[kind])}
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}{' '}
        <Icon name="arrow-right" weight={2} />
      </button>
    </form>
  );
}
