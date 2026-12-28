/** Shared by the browser (instant feedback) and the server (the real check). */
export type LeadKind = 'demo' | 'contact';
export type LeadErrors = Record<string, string>;

type Rule = {
  required?: boolean;
  max: number;
  test?: (value: string) => boolean;
  message?: string;
};

const REQUIRED = 'This field is required.';
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
/** Bangladeshi mobiles work with or without +880 */
const BD_MOBILE = /^(?:(?:\+|00)?880|0)1[3-9]\d{8}$/;
/** Everyone else adds a country code. +8801 is left to the stricter rule above. */
const INTERNATIONAL = /^(?:\+|00)(?!8801)[1-9]\d{6,14}$/;
const isPhone = (v: string) => {
  if (/\p{L}/u.test(v)) return false;
  const number = v.replace(/[^\d+]/g, '');
  return BD_MOBILE.test(number) || INTERNATIONAL.test(number);
};
const isRoomCount = (v: string) => /^[1-9]\d{0,4}$/.test(v);

const EMAIL: Rule = {
  required: true,
  max: 200,
  test: isEmail,
  message: 'Please enter a valid email address.',
};
const PHONE: Rule = {
  max: 30,
  test: isPhone,
  message:
    'Please enter a valid phone number. Outside Bangladesh, start with your country code, e.g. +44 7700 900123.',
};

export const LEAD_RULES: Record<LeadKind, Record<string, Rule>> = {
  demo: {
    name: { required: true, max: 120 },
    hotel: { required: true, max: 160 },
    rooms: {
      required: true,
      max: 5,
      test: isRoomCount,
      message: 'Please enter a whole number of 1 or more.',
    },
    phone: { ...PHONE, required: true },
    email: EMAIL,
    products: { max: 500 },
    message: { max: 4000 },
  },
  contact: {
    name: { required: true, max: 120 },
    email: EMAIL,
    phone: PHONE,
    subject: { max: 200 },
    message: { required: true, max: 4000 },
  },
};

export function readLead(kind: LeadKind, form: FormData) {
  return Object.fromEntries(
    Object.keys(LEAD_RULES[kind]).map((name) => [
      name,
      form.getAll(name).map(String).join(', ').trim(),
    ])
  );
}

export function validateLead(kind: LeadKind, values: Record<string, string>) {
  const errors: LeadErrors = {};
  for (const [name, rule] of Object.entries(LEAD_RULES[kind])) {
    const value = values[name] ?? '';
    if (!value) {
      if (rule.required) errors[name] = REQUIRED;
    } else if (value.length > rule.max) {
      errors[name] = `Please use at most ${rule.max} characters.`;
    } else if (rule.test && !rule.test(value)) {
      errors[name] = rule.message ?? 'Please check this field.';
    }
  }
  return errors;
}
