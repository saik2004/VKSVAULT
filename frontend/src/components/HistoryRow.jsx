import BankBadge from "./BankBadge";
import { rupees } from "../ui";

export default function HistoryRow({ t }) {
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
    </div>
  );
}
