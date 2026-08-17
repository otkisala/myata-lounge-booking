import { describe, expect, it } from 'vitest';

import { validatePhone } from './validation';

describe('validatePhone', () => {
  it.each(['+79991234567', '89991234567', '+7 (999) 123-45-67'])(
    'принимает российский номер %s',
    (phone) => {
      expect(validatePhone(phone)).toBeNull();
    },
  );

  it.each(['+7999123456', '9991234567', '+1 999 123-45-67'])('отклоняет номер %s', (phone) => {
    expect(validatePhone(phone)).not.toBeNull();
  });
});
