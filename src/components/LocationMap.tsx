import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const { address } = COMPANY_INFO;

// Business name plus address, so Google Maps pins the Bright Paper listing
// rather than a bare street address. The embed URL needs no API key.
const MAP_QUERY = `${COMPANY_INFO.name}, Laxminarayan Industrial Estate, Udhana-Pandesara Road,${address.city}, ${address.state} ${address.pincode}`;
const EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;

interface LocationMapProps {
  className?: string;
}

/** Embedded Google Map of the office, with a link to open the Google listing. */
export default function LocationMap({ className = '' }: LocationMapProps) {
  return (
    <div className={`rounded-2xl overflow-hidden border border-neutral-200 shadow-soft bg-white ${className}`}>
      <iframe
        title={`${COMPANY_INFO.name} location on Google Maps`}
        src={EMBED_URL}
        className="w-full h-80 md:h-96 border-0 block"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4">
        <p className="flex items-start text-neutral-700 text-sm">
          <MapPin className="text-primary mr-2 mt-0.5 flex-shrink-0" size={18} />
          <span>
            {address.street}, {address.city}, {address.state} - {address.pincode}
          </span>
        </p>
        <a
          href={address.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 text-center bg-primary text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
