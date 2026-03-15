import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="section-shell pt-4">
      <div className="rounded-[36px] border border-white/10 bg-white/5 px-8 py-12 text-center shadow-soft sm:px-12">
        <p className="section-kicker">Book Your Glow-Up</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-4xl text-white sm:text-5xl">
          Make the salon owner feel like this website already belongs to their brand.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-salon-mist">
          Premium visuals, persuasive structure, and clear appointment actions turn this demo into a sales
          asset from the first scroll.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/booking" className="btn-primary">
            Book Appointment
          </Link>
          <Link to="/services" className="btn-secondary">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
