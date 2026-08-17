import styles from '@/styles/Booking.module.css';
import type { BookingFormData } from '@/types/booking';

interface ConfirmationScreenProps {
  booking: BookingFormData;
  onReset: () => void;
}

function formatDate(value: string): string {
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function getGuestsLabel(count: number): string {
  if (count % 10 === 1 && count % 100 !== 11) return `${count} гость`;
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) {
    return `${count} гостя`;
  }
  return `${count} гостей`;
}

export function ConfirmationScreen({ booking, onReset }: ConfirmationScreenProps) {
  return (
    <section className={`${styles.formCard} ${styles.confirmationCard}`} aria-live="polite">
      <div className={styles.successIcon} aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img">
          <path d="m9 16.5 4.2 4.2L23.5 10.5" />
        </svg>
      </div>

      <p className={styles.stepLabel}>Готово</p>
      <h2>Столик забронирован!</h2>
      <p className={styles.successLead}>
        {booking.name}, ждём вас в Мята Lounge. Подтверждение отправим на указанный номер.
      </p>

      <dl className={styles.bookingSummary}>
        <div>
          <dt>Гость</dt>
          <dd>{booking.name}</dd>
        </div>
        <div>
          <dt>Дата</dt>
          <dd>{formatDate(booking.date)}</dd>
        </div>
        <div>
          <dt>Время</dt>
          <dd>{booking.time}</dd>
        </div>
        <div>
          <dt>Гости</dt>
          <dd>{getGuestsLabel(booking.guests)}</dd>
        </div>
      </dl>

      <div className={styles.notice}>
        <span aria-hidden="true">i</span>
        <p>Столик будет ждать вас 20 минут. Если планы изменятся, пожалуйста, позвоните нам.</p>
      </div>

      <button className={styles.secondaryButton} type="button" onClick={onReset}>
        Забронировать ещё
      </button>
    </section>
  );
}
