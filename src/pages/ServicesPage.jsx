import SEO from '../components/SEO';
import Services from '../components/Services';
import salonConfig from '../data/salonConfig.json';

const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Salon Services | Turn Style Salon Bangalore"
        description="Explore premium hair, makeup, skin, and bridal services at Turn Style Salon in HSR Layout, Bengaluru."
        keywords="hair styling Bangalore, bridal makeup HSR Layout, keratin treatment Bangalore"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          provider: salonConfig.businessName,
          areaServed: salonConfig.location,
        }}
      />
      <section className="section-shell pb-6 pt-16">
        <p className="section-kicker">Service Menu</p>
        <h1 className="section-title">A full salon menu with premium pricing cues and luxury positioning.</h1>
        <p className="section-copy">
          Built to help a salon owner instantly picture this as their next high-end website.
        </p>
      </section>
      <Services />
    </>
  );
};

export default ServicesPage;
