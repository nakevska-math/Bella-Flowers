import { useEffect, useRef, useState } from 'react';
import { BOUQUETS, BOUQUET_NAMES } from '../data/bouquets.js';
import { LIMITS, todayISO, validateReservation } from '../lib/validation.js';

const FIELDS = ['name', 'email', 'phone', 'bouquet', 'quantity', 'date', 'fulfilment', 'address', 'message'];

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  bouquet: '',
  quantity: '1',
  date: '',
  fulfilment: 'pickup',
  address: '',
  message: '',
};

function formatDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function FieldError({ name, errors }) {
  return <p className="field-error" id={`${name}-error`} aria-live="polite">{errors[name] || ''}</p>;
}

export default function ReservationForm({ reserveRequest }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const sectionRef = useRef(null);
  const successRef = useRef(null);
  const inputRefs = useRef({});
  const register = (name) => (el) => { inputRefs.current[name] = el; };

  const isDelivery = values.fulfilment === 'delivery';

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (e) => setField(name, e.target.value),
    'aria-describedby': `${name}-error`,
    'aria-invalid': errors[name] ? true : undefined,
    ref: register(name),
  });

  // "Reserve" clicked on a product card: pre-select it and bring the form into view.
  useEffect(() => {
    if (!reserveRequest) return;
    setField('bouquet', reserveRequest.bouquet);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    // Focus after scrolling starts, without jumping the page.
    const t = setTimeout(() => inputRefs.current.bouquet?.focus({ preventScroll: true }), 400);
    return () => clearTimeout(t);
  }, [reserveRequest]);

  // Switching back to pickup drops any address error.
  useEffect(() => {
    if (!isDelivery) setErrors((e) => (e.address ? { ...e, address: undefined } : e));
  }, [isDelivery]);

  useEffect(() => {
    if (success) successRef.current?.focus();
  }, [success]);

  // Simulated submit delay; cleared if the component unmounts.
  const timerRef = useRef(null);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;

    setSuccess(null);
    const result = validateReservation(values, { bouquets: BOUQUET_NAMES });
    setErrors(result.errors);

    if (!result.valid) {
      const first = FIELDS.find((f) => result.errors[f]);
      inputRefs.current[first]?.focus();
      return;
    }

    // No backend yet: simulate a short submit to prevent double-clicks.
    setSubmitting(true);
    const data = values;
    timerRef.current = setTimeout(() => {
      setSuccess(data);
      setValues(EMPTY);
      setSubmitting(false);
    }, 600);
  }

  return (
    <section id="reserve" className="section section-tinted" ref={sectionRef}>
      <div className="container narrow">
        <h2 className="section-title">Reserve a bouquet</h2>
        <p className="section-intro">
          Fill in the form and we'll have your bouquet ready. Fields marked <span aria-hidden="true">*</span>
          <span className="visually-hidden">with an asterisk</span> are required.
        </p>

        <div ref={successRef} className="form-success" role="status" aria-live="polite" tabIndex={-1} hidden={!success}>
          {success && (
            <>
              <h3>Thank you, {success.name.trim()}!</h3>
              <p>Your reservation has been received. Here is a summary:</p>
              <ul>
                <li>{success.quantity} × {success.bouquet}</li>
                <li>{formatDate(success.date)}</li>
                <li>{success.fulfilment === 'delivery' ? `Delivery to ${success.address.trim()}` : 'Pickup in store'}</li>
              </ul>
              <p>We'll contact you at {success.email.trim()} to confirm.</p>
            </>
          )}
        </div>

        <form className="reservation-form" noValidate onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Full name *</label>
              <input type="text" autoComplete="name" required maxLength={LIMITS.nameMax} {...bind('name')} />
              <FieldError name="name" errors={errors} />
            </div>

            <div className="field">
              <label htmlFor="email">Email *</label>
              <input type="email" autoComplete="email" required {...bind('email')} />
              <FieldError name="email" errors={errors} />
            </div>

            <div className="field">
              <label htmlFor="phone">Phone *</label>
              <input type="tel" autoComplete="tel" required {...bind('phone')} />
              <FieldError name="phone" errors={errors} />
            </div>

            <div className="field">
              <label htmlFor="bouquet">Bouquet *</label>
              <select required {...bind('bouquet')}>
                <option value="">Choose a bouquet…</option>
                {BOUQUETS.map((b) => (
                  <option key={b.name} value={b.name}>{b.name} — €{b.price}</option>
                ))}
              </select>
              <FieldError name="bouquet" errors={errors} />
            </div>

            <div className="field">
              <label htmlFor="quantity">Quantity *</label>
              <input type="number" min={LIMITS.quantityMin} max={LIMITS.quantityMax} step="1" required {...bind('quantity')} />
              <FieldError name="quantity" errors={errors} />
            </div>

            <div className="field">
              <label htmlFor="date">Pickup / delivery date *</label>
              <input type="date" min={todayISO()} required {...bind('date')} />
              <FieldError name="date" errors={errors} />
            </div>
          </div>

          <fieldset className="field fulfilment" aria-describedby="fulfilment-error">
            <legend>How would you like to receive it? *</legend>
            <div className="radio-group">
              {[['pickup', 'Pickup in store'], ['delivery', 'Delivery']].map(([value, label], i) => (
                <label className="radio" key={value}>
                  <input
                    type="radio"
                    name="fulfilment"
                    value={value}
                    checked={values.fulfilment === value}
                    onChange={() => setField('fulfilment', value)}
                    ref={i === 0 ? register('fulfilment') : undefined}
                  />{' '}
                  {label}
                </label>
              ))}
            </div>
            <FieldError name="fulfilment" errors={errors} />
          </fieldset>

          {isDelivery && (
            <div className="field">
              <label htmlFor="address">Delivery address *</label>
              <input type="text" autoComplete="street-address" required {...bind('address')} />
              <FieldError name="address" errors={errors} />
            </div>
          )}

          <div className="field">
            <label htmlFor="message">Message or special requests</label>
            <textarea
              rows={4}
              maxLength={LIMITS.messageMax}
              {...bind('message')}
              aria-describedby="message-help message-error"
            />
            <p className="field-help" id="message-help">{values.message.length}/{LIMITS.messageMax} characters</p>
            <FieldError name="message" errors={errors} />
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? 'Sending…' : 'Reserve my bouquet'}
          </button>
        </form>
      </div>
    </section>
  );
}
