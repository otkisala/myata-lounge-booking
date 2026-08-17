import type { BookingErrors, BookingField, BookingFormData } from '@/types/booking';

function getLocalDateValue(date = new Date()): string {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().split('T')[0];
}

export function getToday(): string {
  return getLocalDateValue();
}

export function validatePhone(value: string): string | null {
  const digits = value.replace(/\D/g, '');

  if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
    return null;
  }

  return 'Введите номер в формате +7 999 123-45-67';
}

export function validateField(
  field: BookingField,
  value: BookingFormData[BookingField],
  today = getToday(),
): string | null {
  switch (field) {
    case 'name':
      if (!String(value).trim()) return 'Укажите имя гостя';
      if (String(value).trim().length < 2) return 'Имя должно содержать минимум 2 символа';
      return null;
    case 'phone':
      if (!String(value).trim()) return 'Укажите номер телефона';
      return validatePhone(String(value));
    case 'date':
      if (!value) return 'Выберите дату';
      if (String(value) < today) return 'Дата не может быть раньше сегодняшней';
      return null;
    case 'time':
      if (!value) return 'Выберите время';
      return null;
    case 'guests': {
      const guests = Number(value);
      if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
        return 'Выберите количество гостей от 1 до 12';
      }
      return null;
    }
  }
}

export function validateBooking(data: BookingFormData): BookingErrors {
  const errors: BookingErrors = {};
  const fields: BookingField[] = ['name', 'phone', 'date', 'time', 'guests'];

  fields.forEach((field) => {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  });

  return errors;
}
