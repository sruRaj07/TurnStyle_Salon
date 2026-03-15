import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import salonConfig from '../data/salonConfig.json';

const SpecialOffer = () => {
  return (
    <section className="section-shell">
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-card-sheen px-8 py-10 shadow-luxe sm:px-12 sm:py-14">
        <div className="absolute inset-0 bg-gradient-to-r from-salon-accent/20 via-transparent to-salon-gold/10" />
        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-salon-gold/30 bg-salon-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-salon-gold">
              {salonConfig.offer.badge}
            </span>
            <h2 className="mt-6 max-w-2xl text-4xl text-white sm:text-5xl">{salonConfig.offer.title}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-salon-mist">
              {salonConfig.offer.description}
            </p>
          </div>

          <div className="glass-panel p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-salon-gold">Limited-time benefit</p>
            <p className="mt-4 text-3xl text-white">Complimentary hair spa upgrade on select bookings.</p>
            <p className="mt-4 text-sm leading-7 text-salon-mist">
              Designed to turn a standard appointment into a signature self-care ritual.
            </p>
            <Link to="/booking" className="btn-primary mt-8 gap-2">
              {salonConfig.offer.cta}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
