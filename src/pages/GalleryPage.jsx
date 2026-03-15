import Gallery from '../components/Gallery';
import SEO from '../components/SEO';

const GalleryPage = () => {
  return (
    <>
      <SEO
        title="Gallery | Turn Style Salon Bangalore"
        description="Browse transformation photos, bridal makeup, salon interiors, and customer results from Turn Style Salon."
        keywords="salon gallery Bangalore, bridal makeup photos, hair transformation salon"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: 'Turn Style Salon Gallery',
        }}
      />
      <section className="section-shell pb-6 pt-16">
        <p className="section-kicker">Lookbook</p>
        <h1 className="section-title">An editorial-style gallery that sells beauty, atmosphere, and trust.</h1>
        <p className="section-copy">
          Responsive, image-led, and tailored for a premium salon presentation on desktop and mobile.
        </p>
      </section>
      <Gallery />
    </>
  );
};

export default GalleryPage;
