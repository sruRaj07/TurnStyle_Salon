import BookingForm from '../components/BookingForm';
import CTASection from '../components/CTASection';
import Gallery from '../components/Gallery';
import Hero from '../components/Hero';
import MapSection from '../components/MapSection';
import SEO from '../components/SEO';
import Services from '../components/Services';
import SpecialOffer from '../components/SpecialOffer';
import Testimonials from '../components/Testimonials';
import salonConfig from '../data/salonConfig.json';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: salonConfig.businessName,
  description:
    'Professional salon in Bangalore offering haircuts, hair spa, keratin treatments and makeup services.',
  telephone: salonConfig.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: salonConfig.address,
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560102',
    addressCountry: 'IN',
  },
  areaServed: 'HSR Layout, Bengaluru',
  url: 'https://turnstylesalon-demo.vercel.app',
};

const Home = () => {
  return (
    <>
      <SEO
        title="Turn Style Salon | Hair & Beauty Salon in HSR Layout Bangalore"
        description="Professional salon in Bangalore offering haircuts, hair spa, keratin treatments and makeup services."
        keywords="salon Bangalore, hair spa Bangalore, best salon HSR Layout, haircut near me"
        schema={schema}
      />
      <Hero />
      <Services preview />
      <SpecialOffer />
      <Gallery preview />
      <Testimonials />
      <section className="section-shell">
        <BookingForm />
      </section>
      <MapSection />
      <CTASection />
    </>
  );
};

export default Home;
