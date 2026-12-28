'use server';

import { saveLead } from '@/lib/cms/store';
import {
  readLead,
  validateLead,
  type LeadErrors,
  type LeadKind,
} from './lead-rules';

export type LeadState = {
  status: 'idle' | 'sent' | 'invalid' | 'failed';
  errors: LeadErrors;
  values: Record<string, string>;
};

export async function submitLead(
  kind: LeadKind,
  _prev: LeadState,
  form: FormData
): Promise<LeadState> {
  const sent: LeadState = { status: 'sent', errors: {}, values: {} };
  if (form.get('website')) return sent; // honeypot filled in: a bot

  const safeKind: LeadKind = kind === 'demo' ? 'demo' : 'contact';
  const values = readLead(safeKind, form);
  const errors = validateLead(safeKind, values);
  if (Object.keys(errors).length > 0) {
    return { status: 'invalid', errors, values };
  }

  try {
    await saveLead({
      kind: safeKind,
      createdAt: new Date().toISOString(),
      values,
    });
    return sent;
  } catch (error) {
    console.error('[lead] could not be saved', error);
    return { status: 'failed', errors: {}, values };
  }
}
