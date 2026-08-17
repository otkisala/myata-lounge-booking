import Head from 'next/head';
import { useState } from 'react';

import { BookingForm } from '@/components/BookingForm';
import { ConfirmationScreen } from '@/components/ConfirmationScreen';
import styles from '@/styles/Booking.module.css';
import type { BookingFormData } from '@/types/booking';

export default function Home() {
  const [booking, setBooking] = useState<BookingFormData | null>(null);

  return (
    <>
      <Head>
        <title>Бронирование столика — Мята Lounge</title>
        <meta
          name="description"
          content="Онлайн-бронирование столика в Мята Lounge"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>

      <main className={styles.page}>
        <div className={styles.shell}>
          <header className={styles.pageHeader}>
            <p className={styles.restaurantName}>Мята Lounge</p>
            <h1>Бронирование столика</h1>
            <p>Выберите удобную дату и время, а мы подготовим столик к вашему приходу.</p>
          </header>
          <div className={styles.cardColumn}>
            {booking ? (
              <ConfirmationScreen booking={booking} onReset={() => setBooking(null)} />
            ) : (
              <BookingForm onSuccess={setBooking} />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
