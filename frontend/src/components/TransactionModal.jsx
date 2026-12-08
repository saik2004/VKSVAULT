import { useState } from "react";
import axios from "axios";
import { API, rupees, inputCls, primaryBtn } from "../ui";

const CATEGORIES = ["grocery", "emi", "business", "medical", "other"];

export default function TransactionModal({ account, onClose, onDone }) {
  const [type, setType] = useState("credit");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("other");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await axios.post(`${API}/transactions`, {
        account: account._id,
        type,
        amount: Number(amount),
        category: type === "debit" ? category : "other",
        note,
      });
      onDone({ type, amount: Number(amount) });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet w-full max-w-md space-y-4 rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:rounded-3xl"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{account.bankName}</p>
            <p className="text-3xl font-bold tabular-nums">{rupees(account.balance)}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white">
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
          {[["credit", "Add money"], ["debit", "Take money"]].map(([t, label]) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                type === t
                  ? t === "credit"
                    ? "bg-emerald-600 text-white shadow"
                    : "bg-rose-600 text-white shadow"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
          <input
            type="number"
            min="1"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className={`${inputCls} pl-8 text-lg font-semibold`}
          />
        </div>

        {type === "debit" && (
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition ${
                  category === c
                    ? "border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                    : "border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={100}
          placeholder="Note (optional)"
          className={inputCls}
        />

        {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}

        <button disabled={saving} className={primaryBtn}>
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}