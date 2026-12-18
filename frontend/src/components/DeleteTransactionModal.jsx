import { useState } from "react";
import axios from "axios";
import { API, rupees } from "../ui";

export default function DeleteTransactionModal({ t, onClose, onDone }) {
  const [busy, setBusy] = useState(false);
  const [adjust, setAdjust] = useState(null); // true = update balance, false = keep it
  const [error, setError] = useState("");
  const credit = t.type === "credit";

  const remove = async () => {
    setBusy(true);
    setError("");
    try {
     await axios.delete(`${API}/transactions/${t._id}`, { params: { adjust } });
      onDone(adjust);
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete");
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet w-full max-w-sm space-y-4 rounded-t-3xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:rounded-3xl"
      >
        <h2 className="text-lg font-bold">Delete this transaction?</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {rupees(t.amount)} {credit ? "credit to" : "debit from"}{" "}
          {t.bankName.toUpperCase()}. What should happen to the bank balance?
        </p>

        <div className="space-y-2 text-left">
          {[
            [
              true,
              "Update balance",
              `Balance goes ${credit ? "down" : "up"} by ${rupees(t.amount)}`,
            ],
            [false, "Keep balance", "Only remove it from history"],
          ].map(([value, title, sub]) => (
            <button
              key={title}
              type="button"
              onClick={() => setAdjust(value)}
              className={`w-full rounded-xl border p-3 transition ${
                adjust === value
                  ? "border-emerald-500 bg-emerald-500/10"
                  : "border-slate-200 dark:border-white/10"
              }`}
            >
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {sub}
              </p>
            </button>
          ))}
        </div>
        {error && (
          <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 py-3 text-sm font-semibold dark:border-white/10"
          >
            Cancel
          </button>
          <button
            onClick={remove}
            disabled={busy || adjust === null}
            className="rounded-xl bg-rose-600 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
