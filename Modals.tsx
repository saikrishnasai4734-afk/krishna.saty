import { X } from 'lucide-react';

export type ActiveModal = 'how-it-works' | 'visit' | 'service' | 'product' | null;

interface ModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
  ownerWhatsApp: string;
  ownerInstagram: string;
}

export function Modals({
  activeModal,
  onClose,
  ownerWhatsApp,
  ownerInstagram,
}: ModalsProps) {
  if (!activeModal) return null;

  const cleanPhone = ownerWhatsApp.replace(/[^0-9]/g, '') || '919849010110';
  const cleanIg = ownerInstagram.replace(/[^a-zA-Z0-9._]/g, '').trim() || 'krishna.stay';
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hi, I viewed your rooms on krishna.stay in Hyderabad, Telangana. I would like to schedule a flat visit and know the original rent.'
  )}`;
  const instagramUrl = `https://instagram.com/${cleanIg}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-7 shadow-2xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[20px] font-bold text-[#111827]">
              {activeModal === 'how-it-works' && 'How krishna.stay Works'}
              {activeModal === 'visit' && 'Schedule a Flat Visit'}
              {activeModal === 'service' && 'Direct Owner Room Stays'}
              {activeModal === 'product' && 'krishna.stay — Our Properties'}
            </h3>
            <p className="text-[13.5px] text-neutral-500 mt-1">
              {activeModal === 'how-it-works' &&
                'All rooms on this website belong directly to us — browse estimated rents online and visit the flat to know the original rent.'}
              {activeModal === 'visit' &&
                'Contact us directly via WhatsApp or Instagram to book a visit to our rooms at Anajpur Ramalayam, Near Ramoji Film City (501512).'}
              {activeModal === 'service' &&
                'Zero brokers and zero third-party listings — deal straight with the property owner.'}
              {activeModal === 'product' &&
                'Our rooms at Anajpur Ramalayam, Near Ramoji Film City, Hyderabad (PIN 501512).'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {activeModal === 'how-it-works' && (
          <ol className="mt-6 space-y-4">
            <li className="p-4 rounded-xl border border-neutral-200">
              <p className="text-[14px] font-bold text-[#111827]">
                01. Browse our rooms by location and estimated budget
              </p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Every listing belongs exclusively to our rooms at Anajpur Ramalayam, Near Ramoji Film City (PIN 501512). Public cards show estimated monthly rent ranges only.
              </p>
            </li>
            <li className="p-4 rounded-xl border border-neutral-200">
              <p className="text-[14px] font-bold text-[#111827]">
                02. Contact us &amp; visit the flat
              </p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Message us directly on WhatsApp or Instagram to book your flat visit.
              </p>
            </li>
            <li className="p-4 rounded-xl border border-neutral-200">
              <p className="text-[14px] font-bold text-[#111827]">
                03. Owner tells you the original rent on visit
              </p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Original rent is never published online — when you visit the flat, the owner shares the exact rent and terms in person.
              </p>
            </li>
          </ol>
        )}

        {activeModal === 'service' && (
          <div className="mt-6 space-y-3.5 text-[14px] text-neutral-700">
            <div className="p-4 rounded-xl border border-neutral-200">
              <p className="font-bold text-[#111827]">100% Direct Owner Properties</p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Every room listed on krishna.stay is owned and managed directly by us—no brokers, no outside agents.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-neutral-200">
              <p className="font-bold text-[#111827]">Estimated Rent Online · Original Rent on Flat Visit</p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Only estimated rent ranges are shown online. Once you contact us and visit the flat, the owner tells you the original rent directly.
              </p>
            </div>
          </div>
        )}

        {activeModal === 'product' && (
          <div className="mt-6 space-y-3.5 text-[14px] text-neutral-700">
            <div className="p-4 rounded-xl border border-neutral-200">
              <p className="font-bold text-[#111827]">Our Rooms at Anajpur Ramalayam (501512)</p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Located near Ramoji Film City, Anajpur Ramalayam, Hyderabad, Telangana — PIN 501512.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-neutral-200">
              <p className="font-bold text-[#111827]">Owner-Controlled Rental Catalog</p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                Only the property owner has access to add, update, or remove rooms through Owner Access.
              </p>
            </div>
          </div>
        )}

        {activeModal === 'visit' && (
          <div className="mt-6 space-y-4">
            <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/70">
              <p className="text-[14px] font-bold text-[#111827]">
                Owner Direct Contact
              </p>
              <p className="text-[13.5px] text-neutral-600 mt-1">
                All rooms belong to krishna.stay. Reach out on WhatsApp or Instagram to schedule a flat visit—the owner will share the original rent when you visit.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[14px] font-semibold transition-colors"
              >
                Message on WhatsApp
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-neutral-300 hover:border-[#111827] text-[#111827] hover:bg-neutral-50 text-[14px] font-semibold transition-colors"
              >
                Message on Instagram (@{cleanIg})
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
