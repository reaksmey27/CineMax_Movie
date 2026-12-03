import { ClipboardDocumentIcon, CheckIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../../../context/LanguageContext";

const PaymentRow = ({ label, value, copyText = value, copied, onCopy }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-1 py-2 sm:space-y-1.5 sm:py-3">
      <dt className="text-[10px] font-medium text-[var(--color-text-muted)] sm:text-xs">
        {label}
      </dt>
      <dd className="flex items-center justify-between gap-3">
        <span className="min-w-0 break-words text-xs font-semibold tracking-wide text-[var(--color-text)] sm:text-sm">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onCopy(copyText, label)}
          aria-label={t("Copy {label}", { label })}
          className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] px-2 text-xs font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-2)] sm:min-h-11"
        >
          {copied === label ? (
            <CheckIcon className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ClipboardDocumentIcon className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">
            {copied === label ? t("Copied") : t("Copy")}
          </span>
        </button>
      </dd>
    </div>
  );
};

export default PaymentRow;
