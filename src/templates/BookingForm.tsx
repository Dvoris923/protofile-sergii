import type { FormEvent } from 'react';
import { useRef, useState } from 'react';

type Booking = { name: string; phone: string; car: string; service: string };
type Field = keyof Booking;

const emptyBooking: Booking = { name: '', phone: '', car: '', service: '' };

const services = [
  'Полірування кузова',
  'Керамічний захист',
  'Потрібна консультація',
];

const fields: {
  key: Field;
  label: string;
  placeholder: string;
  autoComplete: string;
}[] = [
  {
    key: 'name',
    label: 'Ваше ім’я',
    placeholder: 'Наприклад, Олександр',
    autoComplete: 'given-name',
  },
  {
    key: 'phone',
    label: 'Номер телефону',
    placeholder: '+380 __ ___ __ __',
    autoComplete: 'tel',
  },
  {
    key: 'car',
    label: 'Марка та модель авто',
    placeholder: 'Наприклад, BMW 5 Series',
    autoComplete: 'off',
  },
];

function validate(field: Field, value: string) {
  const text = value.trim();
  if (!text) {
    return {
      name: 'Вкажіть ваше ім’я.',
      phone: 'Вкажіть номер телефону.',
      car: 'Вкажіть марку та модель авто.',
      service: 'Оберіть послугу зі списку.',
    }[field];
  }
  if (field === 'name' && text.length < 2) {
    return 'Ім’я має містити щонайменше 2 символи.';
  }
  if (field === 'phone') {
    const digits = text.replace(/\D/g, '');
    if (!/^(380\d{9}|0\d{9})$/.test(digits)) {
      return 'Введіть номер у форматі +380 XX XXX XX XX.';
    }
  }
  if (field === 'car' && text.length < 2) {
    return 'Вкажіть повну марку та модель авто.';
  }
  return '';
}

function Asset({ name, fallback }: { name: string; fallback: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[17px] shrink-0"
    >
      <text x="12" y="18" textAnchor="middle" fill="currentColor">
        {fallback}
      </text>
    </svg>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/assets/${name}.svg`}
      alt=""
      onError={() => setFailed(true)}
      className="shrink-0"
    />
  );
}

export function BookingForm() {
  const [booking, setBooking] = useState<Booking>(emptyBooking);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [stored, setStored] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const firstInput = useRef<HTMLInputElement>(null);

  function update(field: Field, value: string) {
    setBooking((previous) => ({ ...previous, [field]: value }));
    if (submitError) setSubmitError('');
    if (errors[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: validate(field, value),
      }));
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Partial<Record<Field, string>> = {};
    (Object.keys(booking) as Field[]).forEach((field) => {
      const message = validate(field, booking[field]);
      if (message) nextErrors[field] = message;
    });
    setErrors(nextErrors);
    setSubmitError('');

    const firstError = (Object.keys(nextErrors) as Field[])[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    const payload: Booking = {
      name: booking.name.trim(),
      phone: booking.phone.trim(),
      car: booking.car.trim(),
      service: booking.service.trim(),
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setSubmitError(
          data?.error || 'Не вдалося надіслати заявку. Спробуйте ще раз.',
        );
        return;
      }

      setBooking(payload);

      try {
        localStorage.setItem(
          'detailing-booking-preview',
          JSON.stringify({
            ...payload,
            createdAt: new Date().toISOString(),
          }),
        );
        setStored(true);
      } catch {
        setStored(false);
      }

      setSuccess(true);
      requestAnimationFrame(() => successHeading.current?.focus());
    } catch {
      setSubmitError(
        'Помилка з’єднання. Перевірте інтернет та спробуйте ще раз.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setSuccess(false);
    setSubmitError('');
    setBooking(emptyBooking);
    setErrors({});
    requestAnimationFrame(() => firstInput.current?.focus());
  }

  const controlClass =
    'min-h-11 w-full rounded-none border bg-[#1b1b1d] px-[13px] py-3 font-sans font-bold text-sm tracking-[0.4px] text-[#f4f4f5] placeholder:text-[#aaaab0] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#fb718e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121213]';

  return (
    <div
      id="booking"
      style={{ backgroundColor: '#121213' }}
      className="w-full bg-[#121213] font-sans text-[#f4f4f5]"
    >
      <section
        aria-label="Запис на консультацію"
        className="mx-auto grid w-full max-w-[1284px] grid-cols-1 gap-12 px-6 py-14 md:grid-cols-[0.92fr_1.08fr] md:gap-14 md:px-10 md:py-[93px] lg:gap-[100px] lg:px-8 xl:gap-[150px]"
      >
        <aside className="min-w-0">
          <p className="mb-[19px] flex items-center gap-[11px] text-xs font-bold tracking-[2px] text-[#d5d5d7]">
            <span className="h-[2px] w-[27px] shrink-0 bg-[#e11d48]" />
            ЗАПИС НА КОНСУЛЬТАЦІЮ
          </p>
          <h2 className="text-[clamp(38px,4.4vw,62px)] font-black leading-[1.0432] tracking-[-2.6px] xl:tracking-[-3.63px]">
            <span className="block">ВАШОМУ АВТО</span>
            <span className="block">
              ЧАС <span className="text-[#e11d48]">СЯЯТИ.</span>
            </span>
          </h2>
          <p className="mt-[26px] max-w-[390px] text-sm leading-[1.9] text-[#b5b5bb]">
            Залиште контакти — ми зателефонуємо, відповімо на питання та
            підберемо догляд саме для вашого авто.
          </p>
          <div className="mt-[27px] flex items-center gap-3 text-sm text-[#d0d0d3]">
            <Asset name="0db2c" fallback="☎" />
            <a
              href="tel:+0751879239"
              className="inline-flex min-h-11 items-center outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[#fb718e]"
            >
              +38 (075) 187 92 39
            </a>
          </div>
          <div className="mt-1 flex items-center gap-3 text-sm text-[#d0d0d3]">
            <Asset name="19fdd" fallback="◷" />
            <span>Пн–Сб, 10:00–19:00</span>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="mb-[21px] flex items-center justify-between gap-4 border-b border-[#39393c] pb-[15px]">
            <span className="text-xs font-extrabold tracking-[1px] text-[#fb547b]">
              {success ? '02' : '01'} <span className="text-[#b5b5bb]">/</span>{' '}
              02
            </span>
            <h3 className="text-xs leading-[18px] tracking-[1.2px]">
              {success ? 'ЗАЯВКУ ВІДПРАВЛЕНО' : 'РОЗКАЖІТЬ ПРО СЕБЕ'}
            </h3>
          </div>

          {success ? (
            <div
              className="flex min-h-[398px] flex-col items-start py-4"
              role="status"
            >
              <div
                className="mb-6 flex size-14 items-center justify-center border border-[#e11d48] text-3xl text-[#fb547b]"
                aria-hidden="true"
              >
                ✓
              </div>
              <h3
                ref={successHeading}
                tabIndex={-1}
                className="text-2xl font-extrabold outline-none"
              >
                Дякуємо, {booking.name}!
              </h3>
              <p className="mt-4 text-sm leading-6 text-[#d0d0d3]">
                Заявку надіслано. Ми зв’яжемося з вами найближчим часом.
              </p>
              {stored && (
                <p className="mt-2 text-sm leading-6 text-[#b5b5bb]">
                  Копію заявки також збережено в цьому браузері.
                </p>
              )}
              <dl className="my-6 w-full space-y-3 border-y border-[#39393c] py-5 text-sm">
                {[
                  ['Телефон', booking.phone],
                  ['Авто', booking.car],
                  ['Послуга', booking.service],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap justify-between gap-2"
                  >
                    <dt className="text-[#b5b5bb]">{label}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <button
                type="button"
                onClick={reset}
                className="min-h-12 w-full border border-[#e11d48] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#2b1820] focus-visible:ring-2 focus-visible:ring-[#fb718e]"
              >
                Заповнити ще раз
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={submit}
              className="flex flex-col gap-[18px]"
            >
              {fields.map(({ key, label, placeholder, autoComplete }) => (
                <div key={key} className="flex flex-col gap-[9px]">
                  <label
                    htmlFor={key}
                    className="text-sm font-bold tracking-[0.4px] text-[#c8c8cc]"
                  >
                    {label}
                  </label>
                  <input
                    ref={key === 'name' ? firstInput : undefined}
                    id={key}
                    name={key}
                    type={key === 'phone' ? 'tel' : 'text'}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    value={booking[key]}
                    maxLength={key === 'phone' ? 25 : 100}
                    disabled={submitting}
                    required
                    onChange={(event) => update(key, event.target.value)}
                    onBlur={() =>
                      setErrors((previous) => ({
                        ...previous,
                        [key]: validate(key, booking[key]),
                      }))
                    }
                    aria-invalid={Boolean(errors[key])}
                    aria-describedby={errors[key] ? `${key}-error` : undefined}
                    className={`${controlClass} ${
                      errors[key]
                        ? 'border-[#fb718e]'
                        : 'border-[#38383b] hover:border-[#77777b]'
                    }`}
                  />
                  {errors[key] && (
                    <p
                      id={`${key}-error`}
                      className="text-sm text-[#ff9bb0]"
                      aria-live="polite"
                    >
                      {errors[key]}
                    </p>
                  )}
                </div>
              ))}

              <div className="flex flex-col gap-[9px]">
                <label
                  htmlFor="service"
                  className="text-sm font-bold tracking-[0.4px] text-[#c8c8cc]"
                >
                  Оберіть послугу
                </label>
                <div className="relative">
                  <select
                    id="service"
                    name="service"
                    value={booking.service}
                    disabled={submitting}
                    required
                    onChange={(event) => update('service', event.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'service-error' : undefined
                    }
                    className={`${controlClass} appearance-none pr-10 ${
                      errors.service ? 'border-[#fb718e]' : 'border-[#38383b]'
                    }`}
                  >
                    <option value="" disabled>
                      Що вас цікавить?
                    </option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-[13px] top-1/2 -translate-y-1/2">
                    <Asset name="7496c" fallback="⌄" />
                  </span>
                </div>
                {errors.service && (
                  <p
                    id="service-error"
                    className="text-sm text-[#ff9bb0]"
                    aria-live="polite"
                  >
                    {errors.service}
                  </p>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="border border-[#fb718e]/60 bg-[#2b1820]/60 px-3.5 py-2.5 text-sm text-[#ff9bb0]"
                >
                  {submitError}
                </p>
              )}

              <button
  type="submit"
  disabled={submitting}
  style={{ backgroundColor: '#e11d48' }}
  className="mt-1 flex min-h-12 w-full items-center justify-center gap-[17px] bg-[#e11d48] px-[19px] py-[14px] text-xs font-extrabold uppercase tracking-[0.8px] text-white transition-colors hover:bg-[#be123c] focus-visible:ring-2 focus-visible:ring-[#fb718e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121213] active:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-60"
>
  <span>{submitting ? 'Надсилаємо...' : 'Надіслати заявку'}</span>
  <Asset name="51d5d" fallback="→" />
</button>

              <p className="-mt-2 text-sm leading-[1.6] text-[#b5b5bb]">
                Натискаючи кнопку, ви погоджуєтесь на обробку персональних
                даних.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}