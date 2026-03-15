import {
  Crown,
  Flower2,
  Gem,
  HeartHandshake,
  Leaf,
  Palette,
  Scissors,
  Sparkles,
  Star,
  Waves,
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
  Crown,
  Flower2,
  Gem,
  HeartHandshake,
  Leaf,
  Palette,
  Scissors,
  Sparkles,
  Star,
  Waves,
};

const ServiceCard = ({ service, index }) => {
  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="glass-panel group p-6 transition duration-300 hover:-translate-y-2 hover:border-salon-gold/40"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-salon-accent/15 text-salon-accent">
        <Icon size={24} />
      </div>
      <h3 className="mt-6 text-2xl text-white">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-salon-mist">{service.description}</p>
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
        <span className="text-xs uppercase tracking-[0.3em] text-salon-gold">Premium pricing</span>
        <span className="text-sm font-semibold text-white">{service.price}</span>
      </div>
    </motion.article>
  );
};

export default ServiceCard;
