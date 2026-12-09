import { X } from "lucide-react";
import { useState } from "react";
import type { AccountModalMode } from "./HeroNavbar";

interface AccountModalProps {
  mode: AccountModalMode;
  onClose: () => void;
}

export function AccountModal({ mode, onClose }: AccountModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const titles: Record<Exclude<AccountModalMode, null>, { title: string; subtitle: string; cta: string }> = {
    signin: {
      title: "Sign in to Booking.com",
      subtitle: "Access saved stays, Genius discounts, and your upcoming bookings.",
      cta: "Continue with email",
    },
    register: {
      title: "Create your account",
      subtitle: "Unlock member pricing and manage all your stays in one place.",
      cta: "Create account",
    },
    property: {
      title: "List your property",
      subtitle: "Reach travelers searching for hotels, villas, apartments, and coastal cottages.",
      cta: "Get started",
    },
  };

  const current = titles[mode];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
    >
      <div className="w-full max-w-[420px] rounded-[14px] border border-[#E5E7EB] bg-white p-6 shadow-[0_16px_40px_rgba(0,22,60,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <h2 id="account-modal-title" className="text-[20px] font-bold text-[#172B6D]">
            {current.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setEmail("");
              onClose();
            }}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-[6px] text-[#6B7280] hover:bg-[#F5F7FA] hover:text-[#262626]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-[14px] leading-[1.5] text-[#262626]">{current.subtitle}</p>

        {submitted ? (
          <div className="mt-5 rounded-[10px] bg-[#EBF3FF] p-4 text-[14px] text-[#172B6D]">
            Check <span className="font-semibold">{email}</span> for your confirmation link.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label htmlFor="account-email" className="block text-[13px] font-semibold text-[#172B6D]">
                Email address
              </label>
              <input
                id="account-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1.5 w-full rounded-[8px] border border-[#E5E7EB] px-3.5 py-2.5 text-[15px] text-[#262626] focus:border-[#006CE4] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-[8px] bg-[#006CE4] py-2.5 text-[15px] font-semibold text-white hover:bg-[#0057B8]"
            >
              {current.cta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
