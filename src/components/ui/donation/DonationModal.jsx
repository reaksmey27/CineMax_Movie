import PaymentRow from "./PaymentRow";
import useDonationDialog from "./useDonationDialog";
import { createPortal } from "react-dom";
import { XMarkIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { FaCoffee } from "react-icons/fa";
import donationQr from "../../../assets/images/donation-qr.png";
import { useLanguage } from "../../../context/LanguageContext";

// ─── Constants: bank account details ──────────────────────────────────────────

const PAYMENT_INFO = {
  name: "SAN REAKSMEY",
  number: "006 419 870",
  numberRaw: "006419870",
  bank: "ABA Bank",
};

// ─── DonationModal: QR & bank transfer dialog ─────────────────────────────────

const DonationModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const {
    dialogRef,
    closeRef,
    copied,
    message,
    handleCopy,
    handleClose,
  } = useDonationDialog(isOpen, onClose);

  // ─── Render: donation dialog markup ───────────────────────────────────────────

  if (!isOpen) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      id="donation-dialog"
      aria-labelledby="donation-title"
      aria-describedby="donation-description"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          handleClose();
      }}
      className="donation-dialog fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[min(510px,calc(100vw-2rem-2px))] max-w-none overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] p-0 text-[var(--color-text)] shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-2rem)]"
    >
      <div className="w-full">
        <header className="relative border-b border-[var(--color-border)] bg-amber-500/5 px-3 pb-2.5 pt-3 sm:px-5 sm:pb-3 sm:pt-4">
          <button
            ref={closeRef}
            type="button"
            onClick={handleClose}
            aria-label={t("Close donation card")}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
          <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/10 sm:mb-2 sm:h-9 sm:w-9">
            <FaCoffee className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            id="donation-title"
            className="pr-10 text-base font-bold tracking-tight sm:text-2xl"
          >
            {t("Buy me a coffee")}
          </h2>
          <p
            id="donation-description"
            className="mt-1 max-w-lg text-xs leading-relaxed text-[var(--color-text-muted)] sm:mt-2 sm:text-sm"
          >
            {t(
              "Enjoying CineMax? Your support helps me keep building and improving it. Every coffee is appreciated.",
            )}
          </p>
        </header>

        <div className="px-3 py-2 sm:px-5 sm:py-3">
          <div className="grid grid-cols-[96px_minmax(0,1fr)] items-start gap-2 sm:grid-cols-[192px_minmax(0,1fr)] sm:gap-4">
            <section aria-label={t("Scan to donate")} className="text-center">
              <div className="mx-auto w-full max-w-[88px] overflow-hidden rounded-lg bg-white p-1 shadow-sm sm:max-w-[192px] sm:rounded-xl sm:p-2">
                <img
                  src={donationQr}
                  alt={t("Donation QR code for {name} at {bank}", {
                    name: PAYMENT_INFO.name,
                    bank: PAYMENT_INFO.bank,
                  })}
                  className="h-auto w-full"
                  decoding="async"
                />
              </div>
              <p className="mt-1 text-[10px] font-semibold leading-tight sm:mt-2 sm:text-sm sm:leading-normal">
                {t("Scan with your banking app")}
              </p>
              <p className="mt-0.5 text-[10px] leading-tight text-[var(--color-text-muted)] sm:mt-1 sm:text-xs sm:leading-normal">
                {t("Or save the QR code to your phone")}
              </p>
            </section>

            <section
              aria-label={t("Bank transfer details")}
              className="min-w-0"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-amber-400"
                  aria-hidden="true"
                />
                <h3 className="text-xs font-semibold sm:text-sm">{PAYMENT_INFO.bank}</h3>
                <span className="ml-auto rounded-full bg-[var(--color-surface-2)] px-1.5 py-1 text-[10px] text-[var(--color-text-muted)] sm:px-2.5 sm:text-xs">
                  {t("Bank transfer")}
                </span>
              </div>
              <dl className="mt-1.5 divide-y divide-[var(--color-border)] sm:mt-2">
                <PaymentRow
                  label={t("Account name")}
                  value={PAYMENT_INFO.name}
                  copied={copied}
                  onCopy={handleCopy}
                />
                <PaymentRow
                  label={t("Account number")}
                  value={PAYMENT_INFO.number}
                  copyText={PAYMENT_INFO.numberRaw}
                  copied={copied}
                  onCopy={handleCopy}
                />
              </dl>
              <p className="text-[10px] leading-snug text-[var(--color-text-muted)] sm:text-xs sm:leading-relaxed">
                {t(
                  "Open your ABA app to scan the QR code or transfer using the account number above.",
                )}
              </p>
              <p
                role="status"
                aria-live="polite"
                className="mt-2 min-h-5 text-xs text-[var(--color-text)]"
              >
                {message}
              </p>
            </section>
          </div>

          <a
            href={donationQr}
            download="cinemax-donation-qr.png"
            className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300 sm:mt-4 sm:min-h-11 sm:py-3 sm:text-sm"
          >
            <ArrowDownTrayIcon className="h-5 w-5" aria-hidden="true" />{" "}
            {t("Save QR code")}
          </a>
          <button
            type="button"
            onClick={handleClose}
            className="mt-1 flex min-h-10 w-full items-center justify-center rounded-xl text-xs font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface-1)] hover:text-[var(--color-text)] sm:mt-2 sm:min-h-11 sm:text-sm"
          >
            {t("Maybe later")}
          </button>
          <p
            lang="km"
            className="mt-2 border-t border-[var(--color-border)] pt-2 text-center text-xs leading-snug text-[var(--color-text-muted)] sm:mt-3 sm:pt-3 sm:text-sm sm:leading-relaxed"
          >
            សូមអរគុណចំពោះការគាំទ្រ CineMax ❤️ ទឹកចិត្តរបស់អ្នកមានន័យខ្លាំងណាស់។
          </p>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};

export default DonationModal;
