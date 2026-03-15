import { Instagram, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import salonConfig from '../data/salonConfig.json';

const Footer = () => {
  return (
    <footer className="border-t border-white/10">
      <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1.1fr_0.7fr_0.7fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.2em] text-white">TURN STYLE SALON</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-salon-mist">
            Boutique hair and beauty experiences in HSR Layout, Bengaluru, designed with a polished,
            high-conversion agency aesthetic.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-salon-gold">Quick Links</p>
          <div className="mt-5 space-y-3 text-sm text-salon-mist">
            <Link to="/">Home</Link>
            <Link to="/services" className="block">
              Services
            </Link>
            <Link to="/gallery" className="block">
              Gallery
            </Link>
            <Link to="/booking" className="block">
              Booking
            </Link>
            <Link to="/contact" className="block">
              Contact
            </Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-salon-gold">Contact</p>
          <div className="mt-5 space-y-4 text-sm text-salon-mist">
            <p className="flex gap-3">
              <MapPin size={16} className="mt-1 text-salon-accent" />
              <span>{salonConfig.address}</span>
            </p>
            <a href={`tel:${salonConfig.phone}`} className="flex gap-3">
              <Phone size={16} className="mt-1 text-salon-accent" />
              <span>{salonConfig.phone}</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex gap-3">
              <Instagram size={16} className="mt-1 text-salon-accent" />
              <span>@turnstylesalon</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
