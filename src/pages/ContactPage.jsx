import MapSection from '../components/MapSection';
import SEO from '../components/SEO';

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact | Turn Style Salon Bangalore"
        description="Visit or contact Turn Style Salon in HSR Layout, Bengaluru for premium hair and beauty services."
        keywords="salon contact Bangalore, HSR Layout salon phone number"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Turn Style Salon Contact',
        }}
      />
      <section className="section-shell pb-6 pt-16">
        <p className="section-kicker">Contact Us</p>
        <h1 className="section-title">Easy contact details, clear location context, and built-in action points.</h1>
        <p className="section-copy">
          This page is designed to reduce drop-off and increase appointment enquiries.
        </p>
      </section>
      <MapSection />
    </>
  );
};

export default ContactPage;
