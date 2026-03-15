import { ArrowRight, PhoneCall, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import salonConfig from '../data/salonConfig.json';

const Hero = () => {
  return (
    <section className="section-shell relative overflow-hidden pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="section-kicker">HSR Layout, Bengaluru</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            {salonConfig.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-salon-mist">
            {salonConfig.heroSubheadline}. Elevated service, camera-ready results, and a salon atmosphere
            designed like a boutique luxury retreat.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/booking" className="btn-primary gap-2">
              Book Appointment
              <ArrowRight size={16} />
            </Link>
            <a href={`tel:${salonConfig.phone}`} className="btn-secondary gap-2">
              <PhoneCall size={16} />
              Call Now
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['10+', 'Premium services'],
              ['4.9/5', 'Client satisfaction'],
              ['7 Days', 'Open every week'],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel p-4">
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-sm text-salon-mist">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -left-10 top-12 hidden h-32 w-32 rounded-full bg-salon-accent/20 blur-3xl lg:block" />
          <div className="glass-panel overflow-hidden p-4 shadow-luxe">
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury salon styling session"
                className="h-[520px] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-salon-ink via-salon-ink/15 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div className="max-w-xs rounded-[24px] border border-white/10 bg-salon-ink/70 p-5 backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.35em] text-salon-gold">Signature look</p>
                  <p className="mt-3 text-2xl font-semibold text-white">
                    Crafted styling for weddings, events, and everyday polish.
                  </p>
                </div>
                <div className="hidden rounded-full border border-white/10 bg-white/10 p-4 text-salon-gold backdrop-blur-xl sm:block">
                  <Sparkles size={30} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
