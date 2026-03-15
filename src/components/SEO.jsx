import { useEffect } from 'react';

const SEO = ({ title, description, keywords, schema }) => {
  useEffect(() => {
    document.title = title;

    const ensureMeta = (name, content) => {
      let element = document.querySelector(`meta[name="${name}"]`);

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    ensureMeta('description', description);
    ensureMeta('keywords', keywords);

    let schemaTag = document.getElementById('local-business-schema');

    if (!schemaTag) {
      schemaTag = document.createElement('script');
      schemaTag.id = 'local-business-schema';
      schemaTag.type = 'application/ld+json';
      document.head.appendChild(schemaTag);
    }

    schemaTag.textContent = JSON.stringify(schema);
  }, [description, keywords, schema, title]);

  return null;
};

export default SEO;
