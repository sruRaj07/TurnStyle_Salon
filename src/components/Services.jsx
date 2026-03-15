import { Link } from 'react-router-dom';
import services from '../data/services.json';
import ServiceCard from './ServiceCard';

const Services = ({ preview = false }) => {
  const visibleServices = preview ? services.slice(0, 6) : services;

  return (
    <section className="section-shell">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="section-kicker">Luxury Services</p>
          <h2 className="section-title">Tailored beauty rituals with premium finishing.</h2>
          <p className="section-copy">
            Every service is designed to feel personal, polished, and indulgent, from a quick refresh
            to full-event glam.
          </p>
        </div>
        {preview ? (
          <Link to="/services" className="btn-secondary">
            Explore Full Menu
          </Link>
        ) : null}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleServices.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Services;
