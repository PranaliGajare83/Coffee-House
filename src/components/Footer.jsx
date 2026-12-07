import { Mail, MapPin, Phone, X } from 'lucide-react';
import { useState } from 'react';

export default function Footer({ onNavigate, onNotify }) {
  const [infoModal, setInfoModal] = useState(null);

  const handleSocialClick = (platform) => {
    onNotify(`Academic portfolio preview: ${platform} profile link activated.`);
  };

  return (
    <footer className="border-t border-[#1A1A1A]/10 bg-[#1E3932] text-[#F7F5F0]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Column 1: Brand & Academic Context */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display cursor-pointer text-2xl font-semibold tracking-tight text-white"
            >
              Verdant Roast
            </button>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#F7F5F0]/80">
              An unofficial Starbucks-inspired coffee house web application crafted as a third-year BSc IT academic portfolio project. Designed with React, JavaScript, and LocalStorage persistence.
            </p>
            <p className="mt-3 text-xs text-[#F7F5F0]/65">
              Educational demonstration only. Not affiliated with or endorsed by Starbucks Corporation.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5F0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Beverage Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rewards')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Rewards Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support & Social */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white">Support &amp; Info</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5F0]/80">
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('contact')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('privacy')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Privacy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Project Documentation
                </button>
              </li>
            </ul>

            {/* Social Media Actions */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="Instagram"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#1E3932]"
              >
                IG
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('LinkedIn')}
                aria-label="LinkedIn"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#1E3932]"
              >
                IN
              </button>
              <button
                type="button"
                onClick={() => handleSocialClick('GitHub')}
                aria-label="GitHub"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-xs font-medium text-white transition-colors hover:bg-white hover:text-[#1E3932]"
              >
                GH
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#F7F5F0]/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Verdant Roast · BSc IT Third-Year Academic Portfolio Project.</p>
          <p>All prices displayed in INR (₹) for demonstration.</p>
        </div>
      </div>

      {/* Contact / Privacy Info Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#F7F5F0] p-6 text-[#1A1A1A] shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#1A1A1A] hover:bg-[#EBE6DC]"
            >
              <X className="h-5 w-5" />
            </button>

            {infoModal === 'contact' ? (
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1E3932]">
                  Contact &amp; Campus Cafe
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  Questions regarding this academic coffee house storefront demonstration can be directed to the portfolio author.
                </p>
                <div className="mt-5 space-y-3 text-sm text-[#1A1A1A]">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#006241]" />
                    <span>Department of Information Technology, Academic Demo Storefront</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#006241]" />
                    <span>portfolio.demo@verdantroast.edu.example</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#006241]" />
                    <span className="tabular-nums">+91 22 0000 1234 (Sample Helpline)</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#1E3932]">
                  Privacy &amp; LocalStorage Notice
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  This frontend-only application stores your shopping bag items locally inside your browser&apos;s <code className="rounded bg-[#EBE6DC] px-1.5 py-0.5 text-xs text-[#1A1A1A]">localStorage</code> so your selections remain intact across page refreshes.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  No personal credentials, payment cards, or server-side analytics are collected or transmitted. Clearing your bag or browser storage removes all saved session data immediately.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
