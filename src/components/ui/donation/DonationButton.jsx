import { useState } from "react";
import { FaCoffee } from "react-icons/fa";
import { useLanguage } from "../../../context/LanguageContext";
import DonationModal from "./DonationModal";

// ─── Component ────────────────────────────────────────────────────────────────

const DonationButton = () => {
  const { t } = useLanguage();
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsDonationOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isDonationOpen}
        aria-controls="donation-dialog"
        className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-[120] inline-flex h-12 w-12 items-center justify-center rounded-full border border-amber-100 bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 p-0 text-slate-950 shadow-[0_8px_28px_rgba(245,158,11,0.5)] ring-2 ring-amber-200/60 transition-all duration-300 hover:-translate-y-1 hover:from-amber-200 hover:to-orange-400 hover:shadow-[0_10px_32px_rgba(245,158,11,0.65)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] sm:right-[calc(1.5rem+env(safe-area-inset-right))]"
        aria-label={t("Buy me a coffee")}
        title={t("Buy me a coffee")}
      >
        <FaCoffee className="h-5 w-5" aria-hidden="true" />
      </button>
      <DonationModal
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
      />
    </>
  );
};

export default DonationButton;
