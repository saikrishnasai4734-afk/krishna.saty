import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavPage = 'Home' | 'Service' | 'Product';

interface NavbarProps {
  activeNav: NavPage;
  onSelectNav: (nav: NavPage) => void;
  onOpenHowItWorks: () => void;
  onOpenOwnerPortal: () => void;
  onOpenScheduleVisit: () => void;
}

function KamLogoIcon() {
  return (
    <svg
      width="30"
      height="28"
      viewBox="0 0 32 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Chimneys & Pitched Roof */}
      <path
        d="M16 2L2.5 13.4C1.9 13.9 2.25 14.9 3.05 14.9H6V26.2C6 27.2 6.8 28 7.8 28H24.2C25.2 28 26 27.2 26 26.2V14.9H28.95C29.75 14.9 30.1 13.9 29.5 13.4L25.5 10V5.2C25.5 4.55 24.95 4 24.3 4H22.2C21.55 4 21 4.55 21 5.2V6.2L16 2Z"
        fill="#0F8A44"
      />
      {/* White Key / Doorway Motif inside House */}
      <circle cx="16" cy="15.2" r="2.6" fill="#FFFFFF" />
      <path
        d="M14.5 17.2H17.5L18.3 23.4H13.7L14.5 17.2Z"
        fill="#FFFFFF"
      />
      <rect x="17.2" y="19.5" width="2.2" height="1.4" rx="0.5" fill="#FFFFFF" />
      <rect x="17.2" y="21.5" width="1.7" height="1.3" rx="0.5" fill="#FFFFFF" />
    </svg>
  );
}

export function Navbar({
  activeNav,
  onSelectNav,
  onOpenHowItWorks,
  onOpenOwnerPortal,
  onOpenScheduleVisit,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavPage[] = ['Home', 'Service', 'Product'];

  return (
    <header className="w-full bg-white">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 h-[78px] flex items-center justify-between gap-6">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => onSelectNav('Home')}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A44] rounded-md"
          aria-label="krishna.stay Home"
        >
          <KamLogoIcon />
          <span className="text-[17px] sm:text-[18px] tracking-[-0.025em] leading-none">
            <span className="font-bold text-[#0D2818]">krishna</span>
            <span className="font-extrabold text-[#0F8A44]">.stay</span>
          </span>
        </button>

        {/* Center: Primary Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {navItems.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onSelectNav(item)}
                className={`text-[14px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A44] rounded-sm ${
                  isActive
                    ? 'font-semibold text-[#111827]'
                    : 'font-medium text-[#737373] hover:text-[#111827]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right: Secondary Links + Primary CTA */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0">
          <button
            type="button"
            onClick={onOpenHowItWorks}
            className="text-[14px] font-medium text-[#111827] hover:text-[#0F8A44] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A44] rounded-sm"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={onOpenOwnerPortal}
            className="text-[14px] font-medium text-[#111827] hover:text-[#0F8A44] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F8A44] rounded-sm"
          >
            Owner access
          </button>
          <button
            type="button"
            onClick={onOpenScheduleVisit}
            className="bg-[#0F8A44] hover:bg-[#0B7137] active:scale-[0.99] text-white text-[13.5px] font-semibold px-4 py-2 rounded-[8px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F8A44]"
          >
            Schedule visit
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#111827] hover:bg-neutral-100 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 py-4 space-y-3">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onSelectNav(item);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-3 rounded-lg text-sm cursor-pointer ${
                  activeNav === item
                    ? 'bg-[#0F8A44]/10 text-[#0F8A44] font-semibold'
                    : 'text-neutral-700 hover:bg-neutral-100 font-medium'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-neutral-100 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenHowItWorks();
              }}
              className="flex-1 py-2.5 px-3 rounded-lg border border-neutral-200 text-sm font-medium text-[#111827] whitespace-nowrap cursor-pointer"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOwnerPortal();
              }}
              className="flex-1 py-2.5 px-3 rounded-lg border border-neutral-200 text-sm font-medium text-[#111827] whitespace-nowrap cursor-pointer"
            >
              Owner access
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenScheduleVisit();
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-[#0F8A44] text-white text-sm font-semibold cursor-pointer"
            >
              Schedule visit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
