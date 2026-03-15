import { Clock3, MapPin, Phone } from 'lucide-react';
import salonConfig from '../data/salonConfig.json';

const MapSection = () => {
  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel p-8 sm:p-10">
          <p className="section-kicker">Visit Us</p>
          <h2 className="mt-4 text-4xl text-white">A destination salon in the heart of HSR Layout.</h2>
          <div className="mt-8 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 text-salon-accent" size={20} />
              <div>
                <p className="font-semibold text-white">Address</p>
                <p className="mt-1 text-sm leading-7 text-salon-mist">{salonConfig.address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 text-salon-accent" size={20} />
              <div>
                <p className="font-semibold text-white">Phone</p>
                <a href={`tel:${salonConfig.phone}`} className="mt-1 block text-sm text-salon-mist">
                  {salonConfig.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock3 className="mt-1 text-salon-accent" size={20} />
              <div>
                <p className="font-semibold text-white">Working Hours</p>
                <div className="mt-1 space-y-1 text-sm text-salon-mist">
                  {salonConfig.workingHours.map((hours) => (
                    <p key={hours}>{hours}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[36px] border border-white/10 shadow-luxe">
          <iframe
            src={salonConfig.mapEmbedUrl}
            title="Turn Style Salon Location Map"
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default MapSection;
