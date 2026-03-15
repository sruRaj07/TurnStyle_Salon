import { useMemo, useState } from 'react';
import services from '../data/services.json';

const initialState = {
  name: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
};

const BookingForm = () => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^\+?\d[\d\s-]{8,}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.service) nextErrors.service = 'Please select a service.';
    if (!formData.date) nextErrors.date = 'Please choose a date.';
    if (!formData.time) nextErrors.time = 'Please choose a time.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    setSubmitted(true);
    setFormData(initialState);
  };

  return (
    <div className="glass-panel p-8 sm:p-10">
      <div className="mb-8">
        <p className="section-kicker">Book Your Visit</p>
        <h2 className="mt-4 text-3xl text-white sm:text-4xl">Reserve your appointment in minutes.</h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-salon-mist">
          Leave your preferred service and time. This demo confirms the booking request instantly and
          is ready to connect to a real backend later.
        </p>
      </div>

      {submitted ? (
        <div className="mb-8 rounded-[24px] border border-emerald-400/30 bg-emerald-400/10 p-5 text-sm text-emerald-100">
          Your booking request has been sent successfully. Our team will contact you shortly to confirm
          the appointment.
        </div>
      ) : null}

      <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-salon-mist"
            placeholder="Your full name"
          />
          {errors.name ? <p className="mt-2 text-xs text-rose-300">{errors.name}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-salon-mist"
            placeholder="+91 98765 43210"
          />
          {errors.phone ? <p className="mt-2 text-xs text-rose-300">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="service">
            Service
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-salon-slate px-4 py-3 text-white"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? <p className="mt-2 text-xs text-rose-300">{errors.service}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            min={minDate}
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
          />
          {errors.date ? <p className="mt-2 text-xs text-rose-300">{errors.date}</p> : null}
        </div>

        <div>
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="time">
            Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
          />
          {errors.time ? <p className="mt-2 text-xs text-rose-300">{errors.time}</p> : null}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-salon-paper" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-salon-mist"
            placeholder="Tell us about your look, event, or preferences."
          />
        </div>

        <div className="md:col-span-2">
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Confirm Booking Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
