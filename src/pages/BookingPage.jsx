import BookingForm from '../components/BookingForm';
import SEO from '../components/SEO';

const BookingPage = () => {
  return (
    <>
      <SEO
        title="Book Appointment | Turn Style Salon Bangalore"
        description="Book your haircut, styling, makeup, or skin appointment at Turn Style Salon in HSR Layout."
        keywords="book salon appointment Bangalore, haircut booking HSR Layout"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ReservationPage',
          name: 'Turn Style Salon Booking',
        }}
      />
      <section className="section-shell pt-16">
        <BookingForm />
      </section>
    </>
  );
};

export default BookingPage;
