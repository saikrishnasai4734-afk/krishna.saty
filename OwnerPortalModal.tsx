import { useState, type FormEvent } from 'react';
import {
  Check,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Sliders,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_LOCATIONS,
  formatEstimatedRent,
  LISTING_TABS,
  PROPERTY_TYPES_BY_TAB,
  type ListingTab,
  type OwnerEnquiry,
  type RoomListing,
  type SiteSettings,
} from '../data/rooms';

interface OwnerPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  rooms: RoomListing[];
  enquiries: OwnerEnquiry[];
  ownerPin: string;
  siteSettings: SiteSettings;
  onUpdateSiteSettings: (next: SiteSettings, syncToAllRooms: boolean) => void;
  onChangeOwnerPin: (nextPin: string) => void;
  onAddRoom: (newRoom: RoomListing) => void;
  onUpdateRoom: (updated: RoomListing) => void;
  onDeleteRoom: (roomId: string) => void;
  onResetDefaultRooms: () => void;
}

const ROOM_PHOTO_OPTIONS = [
  { label: 'Main Entrance', url: '/frames/frame_000001.jpg' },
  { label: 'Hall & Living', url: '/frames/frame_000100.jpg' },
  { label: 'Balcony View', url: '/frames/frame_000160.jpg' },
  { label: 'Bedroom Doorway', url: '/frames/frame_000224.jpg' },
  { label: 'Bedroom Interior', url: '/frames/frame_000380.jpg' },
  { label: 'Window Room', url: '/frames/frame_000448.jpg' },
];

export function OwnerPortalModal({
  isOpen,
  onClose,
  rooms,
  enquiries,
  ownerPin,
  siteSettings,
  onUpdateSiteSettings,
  onChangeOwnerPin,
  onAddRoom,
  onUpdateRoom,
  onDeleteRoom,
  onResetDefaultRooms,
}: OwnerPortalModalProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [portalTab, setPortalTab] = useState<
    'rentals' | 'add' | 'site' | 'enquiries' | 'security'
  >('rentals');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Edit state for selected room
  const [editTitle, setEditTitle] = useState('');
  const [editTab, setEditTab] = useState<ListingTab>('Rent');
  const [editType, setEditType] = useState('Studio Room');
  const [editLocation, setEditLocation] = useState('Anajpur Ramalayam');
  const [editAddress, setEditAddress] = useState(
    'Anajpur Ramalayam, Near Ramoji Film City, Hyderabad, Telangana 501512'
  );
  const [editImage, setEditImage] = useState(ROOM_PHOTO_OPTIONS[0].url);
  const [editBeds, setEditBeds] = useState('1');
  const [editBaths, setEditBaths] = useState('1');
  const [editSqft, setEditSqft] = useState('450');
  const [editEstMin, setEditEstMin] = useState('');
  const [editEstMax, setEditEstMax] = useState('');
  const [editUtilities, setEditUtilities] = useState('');
  const [editHighlights, setEditHighlights] = useState('');
  const [editWhatsApp, setEditWhatsApp] = useState('');
  const [editInstagram, setEditInstagram] = useState('');
  const [editAvailable, setEditAvailable] = useState('');
  const [editError, setEditError] = useState('');

  // Add new room state (owner-only)
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('Anajpur Ramalayam');
  const [newAddress, setNewAddress] = useState(
    'Anajpur Ramalayam, Near Ramoji Film City, Hyderabad, Telangana 501512'
  );
  const [newTab, setNewTab] = useState<ListingTab>('Rent');
  const [newType, setNewType] = useState('Studio Room');
  const [newImage, setNewImage] = useState(ROOM_PHOTO_OPTIONS[1].url);
  const [newBeds, setNewBeds] = useState('1');
  const [newBaths, setNewBaths] = useState('1');
  const [newSqft, setNewSqft] = useState('450');
  const [newEstMin, setNewEstMin] = useState('9000');
  const [newEstMax, setNewEstMax] = useState('11500');
  const [newWhatsApp, setNewWhatsApp] = useState(siteSettings.ownerWhatsApp);
  const [newInstagram, setNewInstagram] = useState(siteSettings.ownerInstagram);
  const [newAvailable, setNewAvailable] = useState('Available now');
  const [newHighlights, setNewHighlights] = useState(
    'Near Ramoji Film City, Anajpur Ramalayam, PIN 501512'
  );
  const [newUtilities, setNewUtilities] = useState(
    'Direct owner rental — exact original rent shared during flat visit.'
  );
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState('');

  // Site control state
  const [siteOwnerName, setSiteOwnerName] = useState(siteSettings.ownerDisplayName);
  const [siteHeroSubtext, setSiteHeroSubtext] = useState(siteSettings.heroSubtext);
  const [siteWhatsApp, setSiteWhatsApp] = useState(siteSettings.ownerWhatsApp);
  const [siteInstagram, setSiteInstagram] = useState(siteSettings.ownerInstagram);
  const [syncRoomsContact, setSyncRoomsContact] = useState(true);
  const [siteSaveMsg, setSiteSaveMsg] = useState('');

  // Change passcode state
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [nextPinInput, setNextPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (!isOpen) return null;

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ownerPin) {
      setIsUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect owner passcode.');
    }
  };

  const startEditing = (room: RoomListing) => {
    setEditingId(room.id);
    setEditTitle(room.title);
    setEditTab(room.tab);
    setEditType(room.type);
    setEditLocation(room.location);
    setEditAddress(room.address);
    setEditImage(room.image);
    setEditBeds(String(room.beds));
    setEditBaths(String(room.baths));
    setEditSqft(String(room.sqft));
    setEditEstMin(String(room.estimatedMin));
    setEditEstMax(String(room.estimatedMax));
    setEditUtilities(room.utilitiesNote);
    setEditHighlights(room.highlights.join(', '));
    setEditWhatsApp(room.ownerWhatsApp);
    setEditInstagram(room.ownerInstagram);
    setEditAvailable(room.availableFrom);
    setEditError('');
  };

  const handleSaveEdit = (room: RoomListing) => {
    const min = Number(editEstMin);
    const max = Number(editEstMax);
    const beds = Math.max(0, Number(editBeds) || 0);
    const baths = Math.max(1, Number(editBaths) || 1);
    const sqft = Math.max(100, Number(editSqft) || 350);

    if (
      !editTitle.trim() ||
      Number.isNaN(min) ||
      min <= 0 ||
      Number.isNaN(max) ||
      max < min
    ) {
      setEditError('Please enter a valid room title and estimated rent range.');
      return;
    }

    const parsedHighlights = editHighlights
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    onUpdateRoom({
      ...room,
      title: editTitle.trim(),
      tab: editTab,
      type: editType,
      location: editLocation,
      address:
        editAddress.trim() ||
        `${editLocation}, Near Ramoji Film City, Hyderabad, Telangana 501512`,
      image: editImage.trim() || room.image,
      beds: editTab === 'Commercial' ? 0 : beds,
      baths,
      sqft,
      estimatedMin: min,
      estimatedMax: max,
      estimatedRentLabel: formatEstimatedRent(min, max),
      utilitiesNote: editUtilities.trim(),
      highlights: parsedHighlights.length > 0 ? parsedHighlights : room.highlights,
      ownerName: siteSettings.ownerDisplayName,
      ownerWhatsApp: editWhatsApp.replace(/[^0-9]/g, '') || room.ownerWhatsApp,
      ownerInstagram: editInstagram.replace(/[^a-zA-Z0-9._]/g, '').trim() || room.ownerInstagram,
      availableFrom: editAvailable.trim() || room.availableFrom,
    });
    setEditingId(null);
    setEditError('');
  };

  const handleCreateRoom = (e: FormEvent) => {
    e.preventDefault();
    const min = Number(newEstMin);
    const max = Number(newEstMax);
    const beds = Math.max(0, Number(newBeds) || 0);
    const baths = Math.max(1, Number(newBaths) || 1);
    const sqft = Math.max(100, Number(newSqft) || 350);

    if (
      !newTitle.trim() ||
      !newWhatsApp.trim() ||
      Number.isNaN(min) ||
      min <= 0 ||
      Number.isNaN(max) ||
      max < min
    ) {
      setAddError('Please enter room title, valid estimated rent range, and WhatsApp number.');
      return;
    }

    const parsedHighlights = newHighlights
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const created: RoomListing = {
      id: `ks-${Date.now()}`,
      title: newTitle.trim(),
      location: newLocation,
      address:
        newAddress.trim() ||
        `${newLocation}, Near Ramoji Film City, Hyderabad, Telangana 501512`,
      tab: newTab,
      type: newType,
      image: newImage.trim() || ROOM_PHOTO_OPTIONS[1].url,
      estimatedMin: min,
      estimatedMax: max,
      estimatedRentLabel: formatEstimatedRent(min, max),
      utilitiesNote: newUtilities.trim() || 'Exact original rent shared during flat visit.',
      beds: newTab === 'Commercial' ? 0 : beds,
      baths,
      sqft,
      rating: 5.0,
      ownerName: siteSettings.ownerDisplayName,
      ownerVerified: true,
      ownerWhatsApp: newWhatsApp.replace(/[^0-9]/g, '') || siteSettings.ownerWhatsApp,
      ownerInstagram:
        newInstagram.replace(/[^a-zA-Z0-9._]/g, '').trim() || siteSettings.ownerInstagram,
      availableFrom: newAvailable.trim() || 'Available now',
      highlights:
        parsedHighlights.length > 0
          ? parsedHighlights
          : ['Direct owner property', 'Original rent on flat visit'],
    };

    onAddRoom(created);
    setNewTitle('');
    setAddError('');
    setAddSuccess('Room added to your website.');
    setTimeout(() => setAddSuccess(''), 3500);
  };

  const handleSaveSiteSettings = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = siteWhatsApp.replace(/[^0-9]/g, '') || siteSettings.ownerWhatsApp;
    const cleanIg =
      siteInstagram.replace(/[^a-zA-Z0-9._]/g, '').trim() || siteSettings.ownerInstagram;

    onUpdateSiteSettings(
      {
        ownerDisplayName: siteOwnerName.trim() || 'Krishna (Owner)',
        heroSubtext: siteHeroSubtext.trim() || siteSettings.heroSubtext,
        ownerWhatsApp: cleanPhone,
        ownerInstagram: cleanIg,
      },
      syncRoomsContact
    );
    setSiteSaveMsg('Website controls updated.');
    setTimeout(() => setSiteSaveMsg(''), 3000);
  };

  const handleUpdatePasscode = (e: FormEvent) => {
    e.preventDefault();
    if (currentPinInput.trim() !== ownerPin) {
      setPinChangeMsg({ type: 'err', text: 'Current passcode does not match.' });
      return;
    }
    if (nextPinInput.trim().length < 4) {
      setPinChangeMsg({ type: 'err', text: 'New passcode must be at least 4 characters.' });
      return;
    }
    if (nextPinInput.trim() !== confirmPinInput.trim()) {
      setPinChangeMsg({ type: 'err', text: 'New passcodes do not match.' });
      return;
    }

    onChangeOwnerPin(nextPinInput.trim());
    setCurrentPinInput('');
    setNextPinInput('');
    setConfirmPinInput('');
    setPinChangeMsg({ type: 'ok', text: 'Owner passcode updated in this browser.' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Owner full website control portal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-neutral-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-[20px] font-bold text-[#111827]">
              Owner Full Website &amp; Room Control
            </h3>
            <p className="text-[13px] text-neutral-500 mt-0.5">
              Private owner dashboard — only you can access, edit, add, or remove your rooms and control website details.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => {
                  setIsUnlocked(false);
                  setPinInput('');
                  setEditingId(null);
                  setPinChangeMsg(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 text-[12.5px] font-medium text-neutral-600 hover:bg-neutral-50 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Lock
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close owner portal"
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!isUnlocked ? (
          <div className="p-6 sm:p-10 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#E5F4EC] text-[#0F8A44] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="mt-4 text-[18px] font-bold text-[#111827]">
              Owner Verification Required
            </h4>
            <p className="mt-1.5 text-[13.5px] text-neutral-600 max-w-[440px]">
              This website and all rooms at Anajpur Ramalayam (501512) belong solely to the owner. Enter your private passcode to control all rooms and website settings.
            </p>

            <form
              onSubmit={handleUnlock}
              className="mt-6 w-full max-w-[340px] space-y-3"
            >
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter owner passcode"
                aria-label="Owner passcode"
                autoFocus
                className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-[14px] text-center tracking-widest text-[#111827] focus:border-[#0F8A44] focus:outline-none"
              />
              {pinError && (
                <p className="text-[12.5px] text-red-600">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Unlock Owner Control
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Tabs inside Owner Portal */}
            <div className="px-6 pt-4 border-b border-neutral-200 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setPortalTab('rentals')}
                className={`pb-3 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer ${portalTab === 'rentals'
                  ? 'border-[#0F8A44] text-[#0F8A44]'
                  : 'border-transparent text-neutral-500 hover:text-[#111827]'
                  }`}
              >
                All Rooms ({rooms.length})
              </button>
              <button
                type="button"
                onClick={() => setPortalTab('add')}
                className={`pb-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer ${portalTab === 'add'
                  ? 'border-[#0F8A44] text-[#0F8A44]'
                  : 'border-transparent text-neutral-500 hover:text-[#111827]'
                  }`}
              >
                <Plus className="w-4 h-4" />
                Add Room
              </button>
              <button
                type="button"
                onClick={() => setPortalTab('site')}
                className={`pb-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer ${portalTab === 'site'
                  ? 'border-[#0F8A44] text-[#0F8A44]'
                  : 'border-transparent text-neutral-500 hover:text-[#111827]'
                  }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                Website Control
              </button>
              <button
                type="button"
                onClick={() => setPortalTab('enquiries')}
                className={`pb-3 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer ${portalTab === 'enquiries'
                  ? 'border-[#0F8A44] text-[#0F8A44]'
                  : 'border-transparent text-neutral-500 hover:text-[#111827]'
                  }`}
              >
                Visit Enquiries ({enquiries.length})
              </button>
              <button
                type="button"
                onClick={() => setPortalTab('security')}
                className={`pb-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold border-b-2 transition-colors cursor-pointer ${portalTab === 'security'
                  ? 'border-[#0F8A44] text-[#0F8A44]'
                  : 'border-transparent text-neutral-500 hover:text-[#111827]'
                  }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                Passcode
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {portalTab === 'rentals' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
                    <p className="text-[13px] text-neutral-600">
                      Managing all {rooms.length} rooms at Anajpur Ramalayam (501512).
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onResetDefaultRooms}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 text-[12.5px] font-medium text-neutral-700 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Reset to 5 Default Rooms
                      </button>
                      <button
                        type="button"
                        onClick={() => setPortalTab('add')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[13px] font-semibold cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        Add Room
                      </button>
                    </div>
                  </div>

                  {rooms.map((room) => {
                    const isEditing = editingId === room.id;
                    return (
                      <div
                        key={room.id}
                        className="rounded-xl border border-neutral-200 p-4 sm:p-5 bg-white"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-start gap-3.5">
                            <img
                              src={room.image}
                              alt={room.title}
                              className="w-16 h-12 rounded-lg object-cover border border-neutral-200 shrink-0"
                            />
                            <div>
                              <p className="text-[12px] font-medium text-[#0F8A44]">
                                {room.tab} · {room.type} · {room.location} (501512)
                              </p>
                              <h4 className="text-[16px] font-bold text-[#111827] mt-0.5">
                                {room.title}
                              </h4>
                              <p className="text-[12.5px] text-neutral-500">
                                {room.address}
                              </p>
                            </div>
                          </div>

                          {!isEditing && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => startEditing(room)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-[#0F8A44] hover:text-[#0F8A44] text-[12.5px] font-semibold text-neutral-700 transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                Edit Details
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteRoom(room.id)}
                                aria-label={`Delete ${room.title}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 hover:border-red-500 hover:text-red-600 text-[12.5px] font-semibold text-neutral-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        {!isEditing ? (
                          <div className="mt-4 pt-3.5 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[13px]">
                            <div>
                              <p className="text-[11.5px] text-neutral-500">
                                Public Estimated Rent
                              </p>
                              <p className="font-bold text-[#0F8A44] text-[15px] tabular-nums mt-0.5">
                                {room.estimatedRentLabel}
                              </p>
                            </div>
                            <div>
                              <p className="text-[11.5px] text-neutral-500">
                                Room Specs
                              </p>
                              <p className="font-semibold text-[#111827] mt-0.5 tabular-nums">
                                {room.beds} Bed · {room.baths} Bath · {room.sqft} sq ft
                              </p>
                            </div>
                            <div>
                              <p className="text-[11.5px] text-neutral-500">
                                Your Contact Channels
                              </p>
                              <p className="font-medium text-[#111827] mt-0.5 truncate">
                                WA: +{room.ownerWhatsApp}
                              </p>
                              <p className="text-[12px] text-neutral-600 truncate">
                                IG: @{room.ownerInstagram}
                              </p>
                            </div>
                            <div className="sm:col-span-3 text-[12.5px] text-neutral-600">
                              <span className="font-semibold text-[#111827]">Visit &amp; rental notes: </span>
                              {room.utilitiesNote} · Availability: {room.availableFrom}
                            </div>
                          </div>
                        ) : (
                          <div className="mt-4 pt-4 border-t border-neutral-100 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-2">
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Room Title
                                </label>
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Location
                                </label>
                                <select
                                  value={editLocation}
                                  onChange={(e) => setEditLocation(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] bg-white focus:border-[#0F8A44] focus:outline-none"
                                >
                                  {ALL_LOCATIONS.map((loc) => (
                                    <option key={loc} value={loc}>
                                      {loc}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Category
                                </label>
                                <select
                                  value={editTab}
                                  onChange={(e) => {
                                    const nextTab = e.target.value as ListingTab;
                                    setEditTab(nextTab);
                                    setEditType(PROPERTY_TYPES_BY_TAB[nextTab][0]);
                                  }}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] bg-white focus:border-[#0F8A44] focus:outline-none"
                                >
                                  {LISTING_TABS.map((t) => (
                                    <option key={t} value={t}>
                                      {t}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Room Type
                                </label>
                                <select
                                  value={editType}
                                  onChange={(e) => setEditType(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] bg-white focus:border-[#0F8A44] focus:outline-none"
                                >
                                  {PROPERTY_TYPES_BY_TAB[editTab].map((pt) => (
                                    <option key={pt} value={pt}>
                                      {pt}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Room Photo
                                </label>
                                <select
                                  value={editImage}
                                  onChange={(e) => setEditImage(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] bg-white focus:border-[#0F8A44] focus:outline-none"
                                >
                                  {ROOM_PHOTO_OPTIONS.map((opt) => (
                                    <option key={opt.url} value={opt.url}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                Full Address (with PIN Code)
                              </label>
                              <input
                                type="text"
                                value={editAddress}
                                onChange={(e) => setEditAddress(e.target.value)}
                                className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                              />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Est. Min (₹/mo)
                                </label>
                                <input
                                  type="number"
                                  value={editEstMin}
                                  onChange={(e) => setEditEstMin(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Est. Max (₹/mo)
                                </label>
                                <input
                                  type="number"
                                  value={editEstMax}
                                  onChange={(e) => setEditEstMax(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Beds
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={editBeds}
                                  onChange={(e) => setEditBeds(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Baths
                                </label>
                                <input
                                  type="number"
                                  min="1"
                                  value={editBaths}
                                  onChange={(e) => setEditBaths(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Area (sq ft)
                                </label>
                                <input
                                  type="number"
                                  min="100"
                                  value={editSqft}
                                  onChange={(e) => setEditSqft(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  WhatsApp Number
                                </label>
                                <input
                                  type="text"
                                  value={editWhatsApp}
                                  onChange={(e) => setEditWhatsApp(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Instagram Handle
                                </label>
                                <input
                                  type="text"
                                  value={editInstagram}
                                  onChange={(e) => setEditInstagram(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Availability
                                </label>
                                <input
                                  type="text"
                                  value={editAvailable}
                                  onChange={(e) => setEditAvailable(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Highlights (comma separated)
                                </label>
                                <input
                                  type="text"
                                  value={editHighlights}
                                  onChange={(e) => setEditHighlights(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-semibold text-neutral-700 mb-1">
                                  Visit &amp; Rental Notes
                                </label>
                                <input
                                  type="text"
                                  value={editUtilities}
                                  onChange={(e) => setEditUtilities(e.target.value)}
                                  className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-[13px] focus:border-[#0F8A44] focus:outline-none"
                                />
                              </div>
                            </div>

                            {editError && (
                              <p className="text-[12.5px] text-red-600">{editError}</p>
                            )}

                            <div className="flex items-center justify-end gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-3.5 py-2 rounded-lg border border-neutral-200 text-[12.5px] font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSaveEdit(room)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[12.5px] font-semibold cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Save changes
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              )}

              {portalTab === 'add' && (
                <form onSubmit={handleCreateRoom} className="space-y-4">
                  <div className="rounded-xl border border-[#0F8A44]/25 bg-[#0F8A44]/5 p-4 text-[13px] text-[#0D2818]">
                    Only you (the owner) can add rooms here. Visitors see only the estimated rent range and must contact you &amp; visit the flat at Anajpur Ramalayam (501512) to know the original rent.
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                      Room or flat title
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Room 6 · Sunlit Flat near Anajpur Ramalayam"
                      className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-[14px] text-[#111827] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                        Category
                      </label>
                      <select
                        value={newTab}
                        onChange={(e) => {
                          const nextTab = e.target.value as ListingTab;
                          setNewTab(nextTab);
                          setNewType(PROPERTY_TYPES_BY_TAB[nextTab][0]);
                        }}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-[14px] text-[#111827] bg-white focus:border-[#0F8A44] focus:outline-none"
                      >
                        {LISTING_TABS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                        Location
                      </label>
                      <select
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-[14px] text-[#111827] bg-white focus:border-[#0F8A44] focus:outline-none"
                      >
                        {ALL_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                        Room type
                      </label>
                      <select
                        value={newType}
                        onChange={(e) => setNewType(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2.5 text-[14px] text-[#111827] bg-white focus:border-[#0F8A44] focus:outline-none"
                      >
                        {PROPERTY_TYPES_BY_TAB[newTab].map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                      Full address &amp; PIN code
                    </label>
                    <input
                      type="text"
                      value={newAddress}
                      onChange={(e) => setNewAddress(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-[13.5px] text-[#111827] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#111827] mb-2">
                      Choose room photo
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {ROOM_PHOTO_OPTIONS.map((opt) => (
                        <button
                          key={opt.url}
                          type="button"
                          onClick={() => setNewImage(opt.url)}
                          className={`rounded-lg overflow-hidden border-2 text-left transition-all cursor-pointer ${newImage === opt.url
                            ? 'border-[#0F8A44] ring-2 ring-[#0F8A44]/25'
                            : 'border-neutral-200 hover:border-neutral-300'
                            }`}
                        >
                          <img
                            src={opt.url}
                            alt={opt.label}
                            className="w-full h-12 object-cover"
                          />
                          <span className="block px-1.5 py-1 text-[10.5px] font-medium text-neutral-700 truncate">
                            {opt.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Est. Min (₹/mo)
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={newEstMin}
                        onChange={(e) => setNewEstMin(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Est. Max (₹/mo)
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={newEstMax}
                        onChange={(e) => setNewEstMax(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Beds
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={newBeds}
                        onChange={(e) => setNewBeds(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Baths
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={newBaths}
                        onChange={(e) => setNewBaths(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Area (sq ft)
                      </label>
                      <input
                        type="number"
                        min="100"
                        value={newSqft}
                        onChange={(e) => setNewSqft(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] tabular-nums focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Your WhatsApp (e.g. 919849010110)
                      </label>
                      <input
                        type="text"
                        value={newWhatsApp}
                        onChange={(e) => setNewWhatsApp(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Your Instagram handle
                      </label>
                      <input
                        type="text"
                        value={newInstagram}
                        onChange={(e) => setNewInstagram(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Availability
                      </label>
                      <input
                        type="text"
                        value={newAvailable}
                        onChange={(e) => setNewAvailable(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Highlights (comma separated)
                      </label>
                      <input
                        type="text"
                        value={newHighlights}
                        onChange={(e) => setNewHighlights(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] font-semibold text-[#111827] mb-1">
                        Visit &amp; rental notes
                      </label>
                      <input
                        type="text"
                        value={newUtilities}
                        onChange={(e) => setNewUtilities(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                  </div>

                  {addError && <p className="text-[13px] text-red-600">{addError}</p>}
                  {addSuccess && (
                    <p className="text-[13px] font-semibold text-[#0F8A44]">{addSuccess}</p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setPortalTab('rentals')}
                      className="px-4 py-2 rounded-lg border border-neutral-200 text-[13.5px] font-medium text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                    >
                      Back to All Rooms
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[13.5px] font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Add Room to My Website
                    </button>
                  </div>
                </form>
              )}

              {portalTab === 'site' && (
                <form onSubmit={handleSaveSiteSettings} className="max-w-[560px] space-y-4">
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 text-[13px] text-neutral-700">
                    Control your website&apos;s owner display name, hero description text, and direct WhatsApp &amp; Instagram contact details across the site.
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Owner Display Name
                    </label>
                    <input
                      type="text"
                      value={siteOwnerName}
                      onChange={(e) => setSiteOwnerName(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Hero Subtitle Copy
                    </label>
                    <textarea
                      rows={2}
                      value={siteHeroSubtext}
                      onChange={(e) => setSiteHeroSubtext(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                        Owner WhatsApp Number
                      </label>
                      <input
                        type="text"
                        value={siteWhatsApp}
                        onChange={(e) => setSiteWhatsApp(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                        Owner Instagram Handle
                      </label>
                      <input
                        type="text"
                        value={siteInstagram}
                        onChange={(e) => setSiteInstagram(e.target.value)}
                        className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-[13px] text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={syncRoomsContact}
                      onChange={(e) => setSyncRoomsContact(e.target.checked)}
                      className="rounded border-neutral-300 text-[#0F8A44]"
                    />
                    Apply updated owner name, WhatsApp &amp; Instagram to all rooms
                  </label>

                  {siteSaveMsg && (
                    <p className="text-[13px] font-semibold text-[#0F8A44]">{siteSaveMsg}</p>
                  )}

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Save Website Settings
                  </button>
                </form>
              )}

              {portalTab === 'enquiries' && (
                enquiries.length === 0 ? (
                  <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-10 text-center">
                    <MessageCircle className="w-8 h-8 text-neutral-400 mx-auto" />
                    <p className="mt-3 text-[15px] font-semibold text-[#111827]">
                      No WhatsApp or Instagram enquiries yet
                    </p>
                    <p className="mt-1 text-[13px] text-neutral-500">
                      When a visitor clicks WhatsApp or Instagram on any of your rooms, their enquiry log appears here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {enquiries.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-neutral-200 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-[14px] font-semibold text-[#111827]">
                            {item.roomTitle}
                          </p>
                          <p className="text-[12.5px] text-neutral-500">
                            {item.location} · Contacted via{' '}
                            <span className="font-semibold text-[#0F8A44]">
                              {item.channel}
                            </span>
                          </p>
                        </div>
                        <span className="text-[12px] text-neutral-500 tabular-nums">
                          {item.timestamp}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              )}

              {portalTab === 'security' && (
                <form onSubmit={handleUpdatePasscode} className="max-w-[420px] space-y-4">
                  <p className="text-[13.5px] text-neutral-600">
                    Update your private Owner Access passcode stored in this browser (or configure <code className="text-xs bg-neutral-100 px-1.5 py-0.5 rounded">VITE_OWNER_PIN</code> when deploying).
                  </p>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Current passcode
                    </label>
                    <input
                      type="password"
                      value={currentPinInput}
                      onChange={(e) => setCurrentPinInput(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      New passcode
                    </label>
                    <input
                      type="password"
                      value={nextPinInput}
                      onChange={(e) => setNextPinInput(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12.5px] font-semibold text-[#111827] mb-1">
                      Confirm new passcode
                    </label>
                    <input
                      type="password"
                      value={confirmPinInput}
                      onChange={(e) => setConfirmPinInput(e.target.value)}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-[13.5px] focus:border-[#0F8A44] focus:outline-none"
                    />
                  </div>
                  {pinChangeMsg && (
                    <p
                      className={`text-[13px] font-medium ${pinChangeMsg.type === 'ok' ? 'text-[#0F8A44]' : 'text-red-600'
                        }`}
                    >
                      {pinChangeMsg.text}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-lg bg-[#0F8A44] hover:bg-[#0B7137] text-white text-[13.5px] font-semibold cursor-pointer"
                  >
                    Update Passcode
                  </button>
                </form>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
