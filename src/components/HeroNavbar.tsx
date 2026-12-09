import {
  BedDouble,
  Car,
  CarFront,
  Compass,
  HelpCircle,
  Luggage,
  Menu,
  Plane,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CURRENCIES } from "../data/destinations";
import type { CurrencyCode, NavCategory } from "../types/booking";

export type AccountModalMode = "register" | "signin" | "property" | null;

interface HeroNavbarProps {
  activeCategory: NavCategory;
  onSelectCategory: (category: NavCategory) => void;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  onOpenAccountModal: (mode: AccountModalMode) => void;
}

const NAV_ITEMS: Array<{ id: NavCategory; label: string; icon: typeof BedDouble }> = [
  { id: "Stays", label: "Stays", icon: BedDouble },
  { id: "Flights", label: "Flights", icon: Plane },
  { id: "Flight + Hotel", label: "Flight + Hotel", icon: Luggage },
  { id: "Car rental", label: "Car rental", icon: Car },
  { id: "Attractions", label: "Attractions", icon: Compass },
  { id: "Transfers", label: "Transfers", icon: CarFront },
];

const REGIONS = [
  { code: "IN", label: "India (English)", flag: "IN" },
  { code: "US", label: "United States (English)", flag: "US" },
  { code: "GB", label: "United Kingdom (English)", flag: "GB" },
  { code: "FR", label: "France (Français)", flag: "FR" },
] as const;

function CountryFlag({ code }: { code: "IN" | "US" | "GB" | "FR" }) {
  if (code === "IN") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full shrink-0" aria-hidden="true">
        <clipPath id="in-flag-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#in-flag-clip)">
          <rect width="24" height="8" y="0" fill="#FF9933" />
          <rect width="24" height="8" y="8" fill="#FFFFFF" />
          <rect width="24" height="8" y="16" fill="#138808" />
          <circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="0.8" fill="#000080" />
        </g>
      </svg>
    );
  }
  if (code === "FR") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 rounded-full shrink-0" aria-hidden="true">
        <clipPath id="fr-flag-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#fr-flag-clip)">
          <rect width="8" height="24" x="0" fill="#002395" />
          <rect width="8" height="24" x="8" fill="#FFFFFF" />
          <rect width="8" height="24" x="16" fill="#ED2939" />
        </g>
      </svg>
    );
  }
  return (
    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[11px] font-bold text-white">
      {code}
    </span>
  );
}

export function HeroNavbar({
  activeCategory,
  onSelectCategory,
  currency,
  onChangeCurrency,
  onOpenAccountModal,
}: HeroNavbarProps) {
  const [openMenu, setOpenMenu] = useState<"currency" | "region" | "help" | "mobile" | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<"IN" | "US" | "GB" | "FR">("IN");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header ref={navRef} className="relative z-30 pt-2.5">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top Row: Brand wordmark & Utility / Auth Controls */}
        <div className="flex h-12 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory("Stays");
            }}
            className="text-[23px] sm:text-[25px] font-bold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 rounded-[4px]"
          >
            Booking.com
          </a>

          {/* Desktop Right Utilities */}
          <div className="hidden md:flex items-center gap-3 lg:gap-3.5">
            {/* Currency Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "currency" ? null : "currency")}
                aria-expanded={openMenu === "currency"}
                className="flex h-9 items-center justify-center rounded-[6px] px-2 text-[14px] font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                {currency}
              </button>
              {openMenu === "currency" && (
                <div className="absolute right-0 mt-2 w-52 rounded-[10px] border border-[#E5E7EB] bg-white p-1.5 shadow-[0_12px_28px_rgba(0,22,60,0.18)]">
                  {CURRENCIES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        onChangeCurrency(item.code);
                        setOpenMenu(null);
                      }}
                      className={[
                        "flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-left text-[14px] transition-colors",
                        currency === item.code
                          ? "bg-[#EBF3FF] font-semibold text-[#006CE4]"
                          : "text-[#262626] hover:bg-[#F5F7FA]",
                      ].join(" ")}
                    >
                      <span>{item.label}</span>
                      <span className="font-semibold tabular-nums">{item.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Country / Region */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "region" ? null : "region")}
                aria-label="Select your language and region"
                aria-expanded={openMenu === "region"}
                className="flex h-9 w-9 items-center justify-center rounded-[6px] transition-colors hover:bg-white/10 shrink-0"
              >
                <CountryFlag code={selectedRegion} />
              </button>
              {openMenu === "region" && (
                <div className="absolute right-0 mt-2 w-56 rounded-[10px] border border-[#E5E7EB] bg-white p-1.5 shadow-[0_12px_28px_rgba(0,22,60,0.18)]">
                  {REGIONS.map((reg) => (
                    <button
                      key={reg.code}
                      type="button"
                      onClick={() => {
                        setSelectedRegion(reg.code);
                        setOpenMenu(null);
                      }}
                      className={[
                        "flex w-full items-center gap-2.5 rounded-[6px] px-3 py-2 text-left text-[14px] transition-colors",
                        selectedRegion === reg.code
                          ? "bg-[#EBF3FF] font-semibold text-[#006CE4]"
                          : "text-[#262626] hover:bg-[#F5F7FA]",
                      ].join(" ")}
                    >
                      <CountryFlag code={reg.flag} />
                      <span>{reg.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Help */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === "help" ? null : "help")}
                aria-label="Customer service help"
                aria-expanded={openMenu === "help"}
                className="flex h-9 w-9 items-center justify-center rounded-[6px] text-white transition-colors hover:bg-white/10 shrink-0"
              >
                <HelpCircle className="h-[20px] w-[20px]" strokeWidth={1.75} />
              </button>
              {openMenu === "help" && (
                <div className="absolute right-0 mt-2 w-64 rounded-[10px] border border-[#E5E7EB] bg-white p-4 shadow-[0_12px_28px_rgba(0,22,60,0.18)]">
                  <div className="text-[14px] font-semibold text-[#172B6D]">
                    24/7 Customer Support
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.45] text-[#262626]">
                    Need help with a stay, cancellation, or AI Vibe & Trip Search? Describe your
                    ideal trip in plain language to get 3 top matches.
                  </p>
                </div>
              )}
            </div>

            {/* List your property */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onOpenAccountModal("property");
              }}
              className="flex h-9 items-center rounded-[6px] px-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              List your property
            </button>

            <span className="h-5 w-px bg-white/30" aria-hidden="true" />

            {/* Register */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onOpenAccountModal("register");
              }}
              className="flex h-9 items-center rounded-[8px] bg-white px-4 text-[14px] font-semibold text-[#003B95] transition-colors hover:bg-[#F5F7FA] whitespace-nowrap shrink-0"
            >
              Register
            </button>

            {/* Sign in */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                onOpenAccountModal("signin");
              }}
              className="flex h-9 items-center rounded-[8px] bg-[#006CE4] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#0057B8] whitespace-nowrap shrink-0"
            >
              Sign in
            </button>
          </div>

          {/* Mobile Compact Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenAccountModal("signin")}
              className="rounded-[8px] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#003B95] whitespace-nowrap shrink-0"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "mobile" ? null : "mobile")}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-[6px] text-white hover:bg-white/10"
            >
              {openMenu === "mobile" ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Utility Drawer */}
        {openMenu === "mobile" && (
          <div className="md:hidden mb-3 rounded-[10px] border border-white/15 bg-[#002E75] p-3 text-white space-y-2">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/15">
              <span className="text-[14px] font-medium text-white/85">Currency</span>
              <div className="flex items-center gap-1">
                {CURRENCIES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeCurrency(item.code)}
                    className={[
                      "rounded-[6px] px-2.5 py-1 text-[13px] font-semibold",
                      currency === item.code ? "bg-[#006CE4] text-white" : "text-white/85",
                    ].join(" ")}
                  >
                    {item.code}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onOpenAccountModal("property");
                }}
                className="text-[14px] font-medium text-white py-1.5"
              >
                List your property
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  onOpenAccountModal("register");
                }}
                className="rounded-[8px] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#003B95]"
              >
                Register
              </button>
            </div>
          </div>
        )}

        {/* Second Row: Frosted & Active Blue Booking.com Travel Verticals */}
        <nav
          aria-label="Travel categories"
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto pt-2.5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "flex h-[42px] items-center gap-2 rounded-full px-4 text-[14px] sm:text-[15px] font-medium transition-colors whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[#006CE4] border border-white/40 text-white shadow-[0_2px_8px_rgba(0,22,60,0.2)]"
                    : "bg-[#003B95]/30 border border-white/15 text-white/95 hover:bg-white/15",
                ].join(" ")}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.85} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
