import { Menu, Phone, Scissors, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import salonConfig from '../data/salonConfig.json';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.div
        animate={{
          backgroundColor: isScrolled ? 'rgba(15, 23, 42, 0.88)' : 'rgba(15, 23, 42, 0.45)',
          borderColor: isScrolled ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.08)',
        }}
        className="mx-auto max-w-7xl rounded-full border backdrop-blur-xl"
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-7">
          <Link to="/" className="flex items-center gap-3">
            <span className="rounded-full bg-salon-accent/15 p-2 text-salon-accent">
              <Scissors size={18} />
            </span>
            <div>
              <p className="font-display text-lg tracking-[0.25em] text-white">
                TURN STYLE
              </p>
              <p className="text-[10px] uppercase tracking-[0.4em] text-salon-mist">
                Hair and Beauty Salon
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-white' : 'text-salon-mist hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={`tel:${salonConfig.phone}`} className="btn-secondary gap-2">
              <Phone size={16} />
              Call Now
            </a>
          </div>

          <button
            type="button"
            className="rounded-full border border-white/10 p-2 text-white lg:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isOpen ? (
          <div className="border-t border-white/10 px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-medium ${isActive ? 'text-white' : 'text-salon-mist'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a href={`tel:${salonConfig.phone}`} className="btn-secondary mt-2 gap-2">
                <Phone size={16} />
                Call Now
              </a>
            </div>
          </div>
        ) : null}
      </motion.div>
    </header>
  );
};

export default Navbar;
