import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';

import styles from '@/styles/Booking.module.css';
import type {
  BookingErrors,
  BookingField,
  BookingFormData,
  BookingStatus,
} from '@/types/booking';
import { getToday, validateBooking, validateField } from '@/utils/validation';

interface BookingFormProps {
  onSuccess: (booking: BookingFormData) => void;
}

const TIME_SLOTS = Array.from({ length: 11 }, (_, index) => `${index + 12}:00`);
const GUEST_OPTIONS = Array.from({ length: 12 }, (_, index) => index + 1);

const initialData: BookingFormData = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
};

export function BookingForm({ onSuccess }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>(initialData);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [status, setStatus] = useState<BookingStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const today = getToday();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const updateField = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const field = event.target.name as BookingField;
    const value = field === 'guests' ? Number(event.target.value) : event.target.value;
    const nextData = { ...formData, [field]: value };
    setFormData(nextData);

    if (touched[field]) {
      const error = validateField(field, nextData[field], today);
      setErrors((current) => ({ ...current, [field]: error ?? undefined }));
    }
  };

  const handleBlur = (field: BookingField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    const error = validateField(field, formData[field], today);
    setErrors((current) => ({ ...current, [field]: error ?? undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBooking(formData);
    setTouched({ name: true, phone: true, date: true, time: true, guests: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus('loading');
    timerRef.current = setTimeout(() => {
      setStatus('success');
      onSuccess(formData);
    }, 1500);
  };

  const fieldClassName = (field: BookingField) =>
    `${styles.control} ${errors[field] ? styles.controlError : ''}`;

  return (
    <section className={styles.formCard} aria-labelledby="booking-title">
      <div className={styles.cardHeading}>
        <p className={styles.stepLabel}>Бронирование</p>
        <h2 id="booking-title">Ваш столик</h2>
        <p>Заполните детали — это займёт меньше минуты.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name">Имя гостя</label>
          <input
            className={fieldClassName('name')}
            id="name"
            name="name"
            type="text"
            placeholder="Например, Анна"
            autoComplete="name"
            value={formData.name}
            onChange={updateField}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            disabled={status === 'loading'}
          />
          {errors.name && <p className={styles.error} id="name-error">{errors.name}</p>}
        </div>

        <div className={styles.field}>
          <label htmlFor="phone">Номер телефона</label>
          <input
            className={fieldClassName('phone')}
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 999 123-45-67"
            autoComplete="tel"
            value={formData.phone}
            onChange={updateField}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
            disabled={status === 'loading'}
          />
          {errors.phone ? (
            <p className={styles.error} id="phone-error">{errors.phone}</p>
          ) : (
            <p className={styles.hint} id="phone-hint">Нужен только для подтверждения брони</p>
          )}
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="date">Дата</label>
            <div className={styles.inputWrap}>
              <input
                className={fieldClassName('date')}
                id="date"
                name="date"
                type="date"
                min={today}
                value={formData.date}
                onChange={updateField}
                onBlur={() => handleBlur('date')}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'date-error' : undefined}
                disabled={status === 'loading'}
              />
            </div>
            {errors.date && <p className={styles.error} id="date-error">{errors.date}</p>}
          </div>

          <div className={styles.field}>
            <label htmlFor="time">Время</label>
            <select
              className={fieldClassName('time')}
              id="time"
              name="time"
              value={formData.time}
              onChange={updateField}
              onBlur={() => handleBlur('time')}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'time-error' : undefined}
              disabled={status === 'loading'}
            >
              <option value="" disabled>Выберите</option>
              {TIME_SLOTS.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
            </select>
            {errors.time && <p className={styles.error} id="time-error">{errors.time}</p>}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="guests">Количество гостей</label>
          <select
            className={fieldClassName('guests')}
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={updateField}
            onBlur={() => handleBlur('guests')}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? 'guests-error' : undefined}
            disabled={status === 'loading'}
          >
            {GUEST_OPTIONS.map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'гость' : count < 5 ? 'гостя' : 'гостей'}
              </option>
            ))}
          </select>
          {errors.guests && <p className={styles.error} id="guests-error">{errors.guests}</p>}
        </div>

        <button className={styles.primaryButton} type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? (
            <span className={styles.loadingText}>
              <span className={styles.spinner} aria-hidden="true" />
              Бронирую...
            </span>
          ) : (
            <span className={styles.buttonContent}>Забронировать столик <span aria-hidden="true">→</span></span>
          )}
        </button>

        <p className={styles.privacy}>Нажимая кнопку, вы соглашаетесь на обработку персональных данных</p>
      </form>
    </section>
  );
}
