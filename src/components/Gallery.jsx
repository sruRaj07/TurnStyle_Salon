import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import salonConfig from '../data/salonConfig.json';

const Gallery = ({ preview = false }) => {
  const images = preview ? salonConfig.galleryImages.slice(0, 4) : salonConfig.galleryImages;

  return (
    <section className="section-shell">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="section-kicker">Visual Story</p>
          <h2 className="section-title">A gallery built to sell the experience before the visit.</h2>
          <p className="section-copy">
            Showcasing transformations, bridal beauty, atmosphere, and results with a boutique editorial feel.
          </p>
        </div>
        {preview ? (
          <Link to="/gallery" className="btn-secondary">
            View Full Gallery
          </Link>
        ) : null}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {images.map((item, index) => (
          <motion.figure
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 ${
              !preview && index % 3 === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-salon-ink via-salon-ink/10 to-transparent" />
            </div>
            <figcaption className="p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-salon-gold">{item.category}</p>
              <p className="mt-3 text-xl text-white">{item.title}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
