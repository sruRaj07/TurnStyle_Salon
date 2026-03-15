import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import salonConfig from '../data/salonConfig.json';

const Testimonials = () => {
  return (
    <section className="section-shell">
      <p className="section-kicker">Client Love</p>
      <h2 className="section-title">Why clients return for the experience, not just the service.</h2>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {salonConfig.testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-panel p-7"
          >
            <div className="flex gap-1 text-salon-gold">
              {Array.from({ length: item.rating }).map((_, ratingIndex) => (
                <Star key={`${item.name}-${ratingIndex}`} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="mt-6 text-lg leading-8 text-white">"{item.quote}"</p>
            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-salon-mist">{item.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
