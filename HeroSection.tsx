import { useEffect, useRef, useState, type RefObject } from 'react';
import { ArrowDown, ChevronDown, MapPin, Mic, MicOff, Search, X } from 'lucide-react';
import { ScrollFrameCanvas } from './ScrollFrameCanvas';
import {
  ALL_LOCATIONS,
  BUDGET_OPTIONS_BY_TAB,
  LISTING_TABS,
  PROPERTY_TYPES_BY_TAB,
  QUICK_CATEGORIES,
  TRENDING_LOCATIONS,
  type ListingTab,
  type QuickCategory,
  type RoomListing,
  type SiteSettings,
} from '../data/rooms';

export interface SearchCriteria {
  tab: ListingTab;
  location: string;
  propertyType: string;
  budgetLabel: string;
  quickCategory: QuickCategory | null;
}

interface HeroSectionProps {
  criteria: SearchCriteria;
  onChangeCriteria: (updater: (prev: SearchCriteria) => SearchCriteria) => void;
  onSearch: (override?: Partial<SearchCriteria>) => void;
  trackRef?: RefObject<HTMLElement | null>;
  featuredRooms?: RoomListing[];
  totalRoomsCount?: number;
  siteSettings: SiteSettings;
  onScrollToRooms?: () => void;
}

/**
 * White concave fillet wedge placed adjacent to white cutout blocks so the
 * underlying dark hero container forms smooth inverted 18px corners.
 */
function ConcaveCorner({
  variant,
  size = 18,
  className = '',
}: {
  variant: 'dark-tl' | 'dark-tr';
  size?: number;
  className?: string;
}) {
  const path =
    variant === 'dark-tl'
      ? `M 0 0 L ${size} 0 A ${size} ${size} 0 0 0 0 ${size} Z`
      : `M ${size} 0 L ${size} ${size} A ${size} ${size} 0 0 0 0 0 Z`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      shapeRendering="geometricPrecision"
      className={`pointer-events-none select-none block ${className}`}
    >
      <path d={path} fill="#FFFFFF" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 20 20"
      fill="#FACC15"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.959a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.959c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.175 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.959a1 1 0 00-.364-1.118L2.063 9.386c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.959z" />
    </svg>
  );
}

export function HeroSection({
  criteria,
  onChangeCriteria,
  onSearch,
  trackRef,
  featuredRooms = [],
  totalRoomsCount = 5,
  siteSettings,
  onScrollToRooms,
}: HeroSectionProps) {
  const [openDropdown, setOpenDropdown] = useState<'location' | 'type' | 'budget' | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);

  const typeOptions = PROPERTY_TYPES_BY_TAB[criteria.tab];
  const budgetOptions = BUDGET_OPTIONS_BY_TAB[criteria.tab];

  const locationSuggestions = ALL_LOCATIONS.filter((loc) =>
    loc.toLowerCase().includes(criteria.location.trim().toLowerCase())
  );

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (searchBarRef.current && !searchBarRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleQuickCategoryToggle = (cat: QuickCategory) => {
    const nextCategory = criteria.quickCategory === cat ? null : cat;
    onChangeCriteria((prev) => ({
      ...prev,
      quickCategory: nextCategory,
      propertyType: nextCategory ?? '',
    }));
    onSearch({
      quickCategory: nextCategory,
      propertyType: nextCategory ?? '',
    });
  };

  const handleTabChange = (tab: ListingTab) => {
    onChangeCriteria((prev) => ({
      ...prev,
      tab,
      propertyType: '',
      budgetLabel: '',
    }));
  };

  const handleVoiceSearch = () => {
    if (isListening) {
      setIsListening(false);
      setVoiceNotice(null);
      return;
    }

    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setVoiceNotice('Voice search is unavailable in this browser. Try typing Anajpur or 501512.');
      setTimeout(() => setVoiceNotice(null), 3500);
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      setVoiceNotice('Listening for location...');

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
        setIsListening(false);
        setVoiceNotice(null);
        if (transcript) {
          onChangeCriteria((prev) => ({ ...prev, location: transcript }));
          onSearch({ location: transcript });
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceNotice('Could not capture audio. Please type your location.');
        setTimeout(() => setVoiceNotice(null), 3000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceNotice('Voice search unavailable right now.');
      setTimeout(() => setVoiceNotice(null), 3000);
    }
  };

  const handleTrendingClick = (place: string) => {
    onChangeCriteria((prev) => ({ ...prev, location: place }));
    setOpenDropdown(null);
    onSearch({ location: place });
  };

  return (
    <section className="w-full flex-1 flex flex-col bg-white pb-6 sm:pb-10">
      <div className="w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col">
        {/* UPPER HERO: Category Chips, Star Rating & Line 1 of Headline */}
        <div className="pt-4 sm:pt-6 flex flex-col md:flex-row md:items-end">
          {/* Left Column: Hotel / Lodge / Luxury + 4.9 Star Rating */}
          <div className="md:w-[41%] pb-5 md:pb-9">
            <div
              role="group"
              aria-label="Room categories"
              className="flex flex-wrap items-center gap-1.5"
            >
              {QUICK_CATEGORIES.map((category) => {
                const isSelected = criteria.quickCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleQuickCategoryToggle(category)}
                    className={`px-2.5 py-[2px] rounded-full text-[11px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A44] ${
                      isSelected
                        ? 'border-[#0F8A44] bg-[#0F8A44] text-white'
                        : 'border-[#7A7A7A]/70 bg-white text-[#222222] hover:border-[#0F8A44] hover:text-[#0F8A44]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex items-center gap-1" aria-label="Rated 4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <StarIcon key={idx} />
              ))}
              <span className="ml-1 text-[13.5px] font-bold text-[#111827] tabular-nums">
                4.9
              </span>
            </div>
          </div>

          {/* Right Column (Desktop Line 1 of Headline) */}
          <div className="md:w-[59%] md:pl-5 pb-2 md:pb-2.5">
            <h1 className="text-[34px] sm:text-[40px] md:text-[36px] lg:text-[48px] xl:text-[52px] font-bold tracking-[-0.025em] leading-[1.12] text-[#111827]">
              <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Find</span>
                <span className="inline-block bg-[#0F8A44] text-white px-3 py-0.5 rounded-[8px] leading-[1.12]">
                  Better Rooms
                </span>
              </span>
              <span className="sr-only hidden md:inline">
                {' '}for Your Everyday Living
              </span>
              {/* Mobile-only continuation of headline so it reads naturally on narrow screens */}
              <span className="block md:hidden mt-1">
                for Your Everyday Living
              </span>
            </h1>
            <p className="md:hidden mt-3 text-[14px] leading-relaxed font-medium text-[#222222] max-w-[300px]">
              {siteSettings.heroSubtext}
            </p>
          </div>
        </div>

        {/* HERO SEARCH CONTAINER (Scroll-based video frames animation background) */}
        <div className="relative flex-1 flex flex-col justify-between min-h-[430px] md:min-h-[480px] rounded-[20px] md:rounded-tl-none md:rounded-tr-[20px] md:rounded-b-[20px] bg-[#1A1D1B] text-white">
          {/* Scroll-driven video canvas clipped cleanly to container corners */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-[20px] md:rounded-tl-none md:rounded-tr-[20px] md:rounded-b-[20px] pointer-events-none"
          >
            <ScrollFrameCanvas className="w-full h-full" trackRef={trackRef} />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
          </div>
          {/* DESKTOP STEPPED WHITE CUTOUT GEOMETRY */}
          <div className="hidden md:block relative z-10 select-text">
            {/* Cutout Row A: Left description block + "for Your Everyday" white tab + raised right wing */}
            <div className="flex items-stretch">
              {/* A1: Left white block containing supporting copy */}
              <div className="relative w-[41%] -mt-px bg-white text-[#111827] pr-6 pt-3 pb-4 flex flex-col justify-end shrink-0 before:content-[''] before:absolute before:inset-y-0 before:-left-[2px] before:w-[3px] before:bg-white">
                <p className="text-[13.5px] lg:text-[15px] leading-[1.45] font-medium text-[#111827] max-w-[270px]">
                  {siteSettings.heroSubtext}
                </p>
                {/* Rounds the top-left corner of the dark container's left wing */}
                <ConcaveCorner
                  variant="dark-tl"
                  size={18}
                  className="absolute left-0 -bottom-[18px]"
                />
              </div>

              {/* A2: Center white cutout tab wrapping "for Your Everyday" */}
              <div className="relative bg-white text-[#111827] pl-5 pr-6 pt-0.5 pb-2.5 rounded-br-[18px] -mt-px shrink-0 before:content-[''] before:absolute before:inset-y-0 before:-left-[2px] before:w-[3px] before:bg-white">
                <span
                  aria-hidden="true"
                  className="block text-[36px] lg:text-[48px] xl:text-[52px] font-bold tracking-[-0.025em] leading-[1.12] text-[#111827] whitespace-nowrap"
                >
                  for Your Everyday
                </span>
                {/* Rounds the top-left corner of the dark container's raised right wing */}
                <ConcaveCorner
                  variant="dark-tl"
                  size={18}
                  className="absolute -right-[17.5px] top-[0.5px]"
                />
              </div>

              {/* A3: Raised right wing of dark container */}
              <div className="flex-1 min-w-[36px]" />
            </div>

            {/* Cutout Row B: Exposed left wing + "Living" white tab */}
            <div className="flex items-start">
              {/* B1: Exposed top edge of left wing */}
              <div className="w-[41%] shrink-0" />

              {/* B2: Lower white cutout tab wrapping "Living" */}
              <div className="relative bg-white text-[#111827] pl-5 pr-7 pt-0 pb-3.5 rounded-b-[18px] -mt-px shrink-0">
                <span
                  aria-hidden="true"
                  className="block text-[36px] lg:text-[48px] xl:text-[52px] font-bold tracking-[-0.025em] leading-[1.1] text-[#111827] whitespace-nowrap"
                >
                  Living
                </span>
                {/* Rounds top-right corner of the dark container's left wing */}
                <ConcaveCorner
                  variant="dark-tr"
                  size={18}
                  className="absolute -left-[17.5px] top-[0.5px]"
                />
                {/* Rounds inner step corner where "Living" meets underside of "for Your Everyday" */}
                <ConcaveCorner
                  variant="dark-tl"
                  size={18}
                  className="absolute -right-[17.5px] top-[0.5px]"
                />
              </div>
            </div>
          </div>

          {/* SEARCH MODULE CONTENT INSIDE HERO CONTAINER */}
          <div className="relative z-20 flex-1 flex flex-col items-center justify-center px-5 sm:px-8 lg:px-12 pt-10 md:pt-6 pb-12 sm:pb-14">
            <h2 className="text-[24px] sm:text-[28px] lg:text-[31px] font-bold tracking-[-0.02em] text-white text-center">
              Search Thousands of Rooms
            </h2>

            {/* Category Tabs: Buy | Rent | PG/Co-living | Commercial */}
            <div
              role="tablist"
              aria-label="Property listing type"
              className="mt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-9"
            >
              {LISTING_TABS.map((tab) => {
                const isActive = criteria.tab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab)}
                    className={`relative pb-2 text-[13.5px] sm:text-[14px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-sm ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-white/75 hover:text-white font-medium'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-white rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* White Pill Search Bar */}
            <div ref={searchBarRef} className="mt-6 w-full max-w-[680px] relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setOpenDropdown(null);
                  onSearch();
                }}
                className="w-full bg-white rounded-2xl sm:rounded-full p-2 sm:p-2 sm:pl-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 shadow-[0_14px_34px_rgba(0,0,0,0.28)]"
              >
                {/* Location Input */}
                <div className="relative flex-[1.55] min-w-0 flex items-center">
                  <input
                    type="text"
                    value={criteria.location}
                    onFocus={() => setOpenDropdown('location')}
                    onChange={(e) => {
                      onChangeCriteria((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }));
                      setOpenDropdown('location');
                    }}
                    placeholder="Search Anajpur, Ramalayam, 501512..."
                    aria-label="Search location"
                    className="w-full bg-transparent text-[#111827] placeholder:text-[#737373] text-[13.5px] sm:text-[14px] px-2 sm:px-0 py-2.5 sm:py-2 focus:outline-none truncate"
                  />
                  {criteria.location && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeCriteria((prev) => ({ ...prev, location: '' }))
                      }
                      aria-label="Clear location"
                      className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer shrink-0 mr-1"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {/* Location Suggestions Popover */}
                  {openDropdown === 'location' && locationSuggestions.length > 0 && (
                    <div className="absolute left-0 top-[calc(100%+12px)] w-full sm:w-[260px] bg-white rounded-xl border border-neutral-200 shadow-xl py-1.5 z-40">
                      {locationSuggestions.slice(0, 6).map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => {
                            onChangeCriteria((prev) => ({ ...prev, location: loc }));
                            setOpenDropdown(null);
                          }}
                          className="w-full text-left px-4 py-2 text-[13.5px] text-[#111827] hover:bg-[#0F8A44]/8 hover:text-[#0F8A44] transition-colors cursor-pointer"
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Divider 1 */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block h-7 w-px bg-neutral-200 mx-3 shrink-0"
                />

                {/* Type & Budget Row on Mobile, Inline on Desktop */}
                <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-0 flex-1">
                  {/* Type Dropdown */}
                  <div className="relative flex-1 sm:flex-initial">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === 'type' ? null : 'type'))
                      }
                      aria-expanded={openDropdown === 'type'}
                      className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3 sm:px-3 py-2 text-[13.5px] sm:text-[14px] text-[#262626] hover:text-[#0F8A44] transition-colors whitespace-nowrap cursor-pointer rounded-lg sm:rounded-none"
                    >
                      <span className="truncate max-w-[110px]">
                        {criteria.propertyType || 'Type'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
                          openDropdown === 'type' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openDropdown === 'type' && (
                      <div className="absolute left-0 top-[calc(100%+12px)] w-[195px] bg-white rounded-xl border border-neutral-200 shadow-xl py-1.5 z-40">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeCriteria((prev) => ({
                              ...prev,
                              propertyType: '',
                              quickCategory: null,
                            }));
                            setOpenDropdown(null);
                          }}
                          className={`w-full text-left px-4 py-2 text-[13.5px] transition-colors cursor-pointer ${
                            !criteria.propertyType
                              ? 'text-[#0F8A44] font-semibold bg-[#0F8A44]/8'
                              : 'text-[#111827] hover:bg-neutral-50'
                          }`}
                        >
                          All types
                        </button>
                        {typeOptions.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              const matchingQuick = QUICK_CATEGORIES.includes(
                                type as QuickCategory
                              )
                                ? (type as QuickCategory)
                                : null;
                              onChangeCriteria((prev) => ({
                                ...prev,
                                propertyType: type,
                                quickCategory: matchingQuick,
                              }));
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-2 text-[13.5px] transition-colors cursor-pointer ${
                              criteria.propertyType === type
                                ? 'text-[#0F8A44] font-semibold bg-[#0F8A44]/8'
                                : 'text-[#111827] hover:bg-neutral-50'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Divider 2 */}
                  <div
                    aria-hidden="true"
                    className="h-6 sm:h-7 w-px bg-neutral-200 mx-1 sm:mx-3 shrink-0"
                  />

                  {/* Budget Dropdown */}
                  <div className="relative flex-1 sm:flex-initial">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === 'budget' ? null : 'budget'))
                      }
                      aria-expanded={openDropdown === 'budget'}
                      className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 px-3 sm:px-3 py-2 text-[13.5px] sm:text-[14px] text-[#262626] hover:text-[#0F8A44] transition-colors whitespace-nowrap cursor-pointer rounded-lg sm:rounded-none"
                    >
                      <span className="truncate max-w-[115px]">
                        {criteria.budgetLabel || 'Budget'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-150 ${
                          openDropdown === 'budget' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {openDropdown === 'budget' && (
                      <div className="absolute right-0 sm:left-0 top-[calc(100%+12px)] w-[205px] bg-white rounded-xl border border-neutral-200 shadow-xl py-1.5 z-40">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeCriteria((prev) => ({ ...prev, budgetLabel: '' }));
                            setOpenDropdown(null);
                          }}
                          className={`w-full text-left px-4 py-2 text-[13.5px] transition-colors cursor-pointer ${
                            !criteria.budgetLabel
                              ? 'text-[#0F8A44] font-semibold bg-[#0F8A44]/8'
                              : 'text-[#111827] hover:bg-neutral-50'
                          }`}
                        >
                          Any budget
                        </button>
                        {budgetOptions.map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              onChangeCriteria((prev) => ({
                                ...prev,
                                budgetLabel: opt.label,
                              }));
                              setOpenDropdown(null);
                            }}
                            className={`w-full text-left px-4 py-2 text-[13.5px] tabular-nums transition-colors cursor-pointer ${
                              criteria.budgetLabel === opt.label
                                ? 'text-[#0F8A44] font-semibold bg-[#0F8A44]/8'
                                : 'text-[#111827] hover:bg-neutral-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Action Icons: Voice Mic + Green Search Circle */}
                <div className="flex items-center justify-end gap-2 sm:ml-3 shrink-0 pt-1 sm:pt-0">
                  <button
                    type="button"
                    onClick={handleVoiceSearch}
                    aria-label={isListening ? 'Stop voice search' : 'Voice search'}
                    title="Voice search"
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A44] ${
                      isListening
                        ? 'bg-[#0F8A44] text-white'
                        : 'bg-[#E5F4EC] hover:bg-[#D2ECDD] text-[#0F8A44]'
                    }`}
                  >
                    {isListening ? (
                      <MicOff className="w-[18px] h-[18px]" />
                    ) : (
                      <Mic className="w-[18px] h-[18px]" />
                    )}
                  </button>

                  <button
                    type="submit"
                    aria-label="Search rooms"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0F8A44] hover:bg-[#0B7137] active:scale-[0.97] text-white flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A44]"
                  >
                    <Search className="w-[18px] h-[18px]" strokeWidth={2.25} />
                  </button>
                </div>
              </form>

              {voiceNotice && (
                <p
                  role="status"
                  className="mt-2.5 text-center text-[12.5px] text-white/85"
                >
                  {voiceNotice}
                </p>
              )}
            </div>

            {/* Trending Searches Row */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <span className="text-[12.5px] sm:text-[13px] font-medium text-white/90 mr-0.5 whitespace-nowrap">
                Trending Searches -
              </span>
              {TRENDING_LOCATIONS.map((place) => {
                const isSelected =
                  criteria.location.trim().toLowerCase() === place.toLowerCase();
                return (
                  <button
                    key={place}
                    type="button"
                    onClick={() => handleTrendingClick(place)}
                    className={`px-3.5 py-1 rounded-full text-[12px] sm:text-[12.5px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'border-[#0F8A44] bg-[#0F8A44] text-white'
                        : 'border-white/50 bg-white/[0.04] text-white/95 hover:bg-white/15 hover:border-white'
                    }`}
                  >
                    {place}
                  </button>
                );
              })}
            </div>

            {/* Room Photos & Details Preview Strip Below Search Box */}
            {featuredRooms.length > 0 && (
              <div className="mt-7 w-full max-w-[820px]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {featuredRooms.slice(0, 3).map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => handleTrendingClick(room.location)}
                      className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-black/45 backdrop-blur-md p-2.5 text-left transition-all duration-150 hover:bg-black/60 hover:border-white/45 cursor-pointer"
                    >
                      <img
                        src={room.image}
                        alt={room.title}
                        loading="lazy"
                        className="w-16 h-14 rounded-xl object-cover shrink-0 border border-white/15"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-semibold text-white truncate group-hover:text-[#6EE7A0] transition-colors">
                          {room.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/75 truncate">
                          <MapPin className="w-3 h-3 text-[#4ADE80] shrink-0" />
                          <span className="truncate">{room.location} · 501512</span>
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-bold text-[#6EE7A0] tabular-nums truncate">
                          {room.estimatedRentLabel}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <p className="mt-2.5 text-center text-[11.5px] text-white/80">
                  Anajpur Ramalayam, Near Ramoji Film City (PIN 501512) — Only estimated rent is shown online; visit the flat to know the original rent from the owner.
                </p>

                {onScrollToRooms && (
                  <div className="mt-3 flex justify-center">
                    <button
                      type="button"
                      onClick={onScrollToRooms}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/22 border border-white/25 text-[12px] font-medium text-white transition-colors cursor-pointer"
                    >
                      <span>View all {totalRoomsCount} rooms at Anajpur Ramalayam (501512)</span>
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  onresult: ((event: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}
