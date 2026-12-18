import BankBadge from "./BankBadge";
import { rupees } from "../ui";

export default function HistoryRow({ t, onDelete }) {
  const credit = t.type === "credit";
  const d = new Date(t.date);
  const when = d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-white/5">
      <BankBadge name={t.bankName} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold uppercase">{t.bankName}</p>
        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
          {t.owner}
          {!credit && t.category !== "other" && (
            <span className="capitalize"> · {t.category}</span>
          )}
          {t.note && ` · ${t.note}`}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p
          className={`text-sm font-semibold tabular-nums ${credit ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}
        >
          {credit ? "+" : "−"}
          {rupees(t.amount)}
        </p>
        <p className="whitespace-nowrap text-[11px] text-slate-400">{when}</p>
      </div>
      <button
        onClick={() => onDelete(t)}
        aria-label="Delete transaction"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-600"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5" />
        </svg>
      </button>
    </div>
  );
}