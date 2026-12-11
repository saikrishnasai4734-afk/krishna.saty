import { useState } from 'react';
import { BedDouble, Bath, MapPin, Maximize2, X, Check } from 'lucide-react';
import type { RoomListing } from '../data/rooms';
import type { SearchCriteria } from './HeroSection';

interface SearchResultsPanelProps {
  rooms: RoomListing[];
  criteria: SearchCriteria;
  onResetFilters: () => void;
  onClose?: () => void;
  onContactOwner: (room: RoomListing, channel: 'WhatsApp' | 'Instagram') => void;
  embedded?: boolean;
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SearchResultsPanel({
  rooms,
  criteria,
  onResetFilters,
  onClose,
  onContactOwner,
  embedded = false,
}: SearchResultsPanelProps) {
  const [recentContact, setRecentContact] = useState<Record<string, 'WhatsApp' | 'Instagram'>>({});

  const buildWhatsAppUrl = (room: RoomListing) => {
    const cleanPhone = room.ownerWhatsApp.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(
      `Hi ${room.ownerName}, I saw "${room.title}" in ${room.location} on krishna.stay (${room.estimatedRentLabel}). I would like to schedule a flat visit so I can know the original rent.`
    );
    return `https://wa.me/${cleanPhone}?text=${message}`;
  };

  const buildInstagramUrl = (room: RoomListing) => {
    const cleanHandle = room.ownerInstagram.replace(/[^a-zA-Z0-9._]/g, '').trim();
    return `https://instagram.com/${cleanHandle}`;
  };

  const handleTrackContact = (room: RoomListing, channel: 'WhatsApp' | 'Instagram') => {
    setRecentContact((prev) => ({ ...prev, [room.id]: channel }));
    onContactOwner(room, channel);
  };

  return (
    <section
      aria-label="Search results"
      className="w-full bg-white border-t border-neutral-200 py-10"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#111827] tracking-tight">
              {rooms.length} {rooms.length === 1 ? 'Room' : 'Rooms'} Available at{' '}
              {criteria.location
                ? `${criteria.location} (501512)`
                : 'Anajpur Ramalayam, Near Ramoji Film City (501512)'}
            </h3>
            <p className="text-[13.5px] text-neutral-500 mt-0.5">
              <span>{criteria.tab}</span>
              {criteria.propertyType && (
                <>
                  <span className="mx-1.5">·</span>
                  <span>{criteria.propertyType}</span>
                </>
              )}
              {criteria.budgetLabel && (
                <>
                  <span className="mx-1.5">·</span>
                  <span className="tabular-nums">{criteria.budgetLabel}</span>
                </>
              )}
              <span className="mx-1.5">·</span>
              <span>Only estimated rent is shown online — contact us &amp; visit the flat to know the original rent from the owner</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onResetFilters}
              className="text-[13.5px] font-medium text-[#0F8A44] hover:underline cursor-pointer whitespace-nowrap"
            >
              Reset filters
            </button>
            {!embedded && onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search results"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 text-[13px] font-medium text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Close
              </button>
            )}
          </div>
        </div>

        {rooms.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-10 text-center">
            <p className="text-[16px] font-semibold text-[#111827]">
              No rooms matched your exact filters.
            </p>
            <p className="text-[14px] text-neutral-600 mt-1">
              Try clearing your estimated budget or room type to see more rentals.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 px-5 py-2.5 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              Show all {criteria.tab} rooms
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => {
              const contactedChannel = recentContact[room.id];
              return (
                <article
                  key={room.id}
                  className="rounded-2xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between transition-all hover:border-neutral-300 hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-neutral-100 overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-[11.5px] font-semibold">
                        {room.location} · 501512
                      </span>
                    </div>

                    <div className="p-5 pb-0">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-neutral-500">
                      <span className="font-medium text-[#0F8A44]">
                        {room.type}
                      </span>
                      <span className="tabular-nums font-semibold text-[#111827]">
                        ★ {room.rating.toFixed(1)}
                      </span>
                    </div>

                    <h4 className="mt-2 text-[17px] font-bold text-[#111827] leading-snug">
                      {room.title}
                    </h4>

                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-neutral-600">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                      <span className="truncate">{room.address}</span>
                    </p>

                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-4 text-[12.5px] text-neutral-600 tabular-nums">
                      {room.beds > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-neutral-400" />
                          {room.beds} {room.beds === 1 ? 'Bed' : 'Beds'}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Bath className="w-3.5 h-3.5 text-neutral-400" />
                        {room.baths} {room.baths === 1 ? 'Bath' : 'Baths'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-neutral-400" />
                        {room.sqft} sq ft
                      </span>
                    </div>

                    <p className="mt-3 text-[12.5px] text-neutral-500">
                      {room.highlights.join(' · ')}
                    </p>
                    </div>
                  </div>

                  {/* Estimated Rent + Direct Owner Contact (WhatsApp & Instagram) */}
                  <div className="p-5 pt-4 mt-5 border-t border-neutral-100">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-[16.5px] font-bold text-[#111827] tabular-nums">
                          {room.estimatedRentLabel}
                        </p>
                        <p className="text-[11.5px] text-neutral-500 mt-0.5">
                          Estimated rent only · Owner shares original rent when you visit the flat
                        </p>
                      </div>
                    </div>

                    <p className="mt-2.5 text-[12px] text-neutral-600">
                      Owner: <span className="font-medium text-[#111827]">{room.ownerName}</span> · {room.availableFrom}
                    </p>

                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                      <a
                        href={buildWhatsAppUrl(room)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleTrackContact(room, 'WhatsApp')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[12.5px] font-semibold transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        WhatsApp
                      </a>
                      <a
                        href={buildInstagramUrl(room)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleTrackContact(room, 'Instagram')}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-300 hover:border-[#111827] text-[#111827] hover:bg-neutral-50 text-[12.5px] font-semibold transition-colors whitespace-nowrap"
                      >
                        <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                        Instagram
                      </a>
                    </div>

                    {contactedChannel && (
                      <p className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-medium text-[#0F8A44]">
                        <Check className="w-3.5 h-3.5" />
                        Opening owner&apos;s {contactedChannel} (@{room.ownerInstagram.replace(/^@/, '')})
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
