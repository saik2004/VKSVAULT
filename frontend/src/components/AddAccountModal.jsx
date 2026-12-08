import { useState } from "react";
import axios from "axios";
import { API, inputCls, primaryBtn } from "../ui";

const NEW = "__new__";

export default function AddAccountModal({ owners, onClose, onDone }) {
  const [choice, setChoice] = useState(owners[0] || NEW);
  const [newName, setNewName] = useState("");
  const [bankName, setBankName] = useState("");
  const [openingBalance, setOpeningBalance] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    let owner = choice;
    if (choice === NEW) {
      const typed = newName.trim();
      // if it matches an existing person (any case), reuse that spelling
      owner = owners.find((o) => o.toLowerCase() === typed.toLowerCase()) || typed;
    }

    try {
      await axios.post(`${API}/accounts`, {
        owner,
        bankName: bankName.trim(),
        openingBalance: Number(openingBalance),
      });
    onDone({ owner, bankName: bankName.trim(), openingBalance: Number(openingBalance) });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const chip = (active) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition ${
      active
        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
        : "border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/5"
    }`;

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
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Add bank</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white">
            ✕
          </button>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">Whose bank?</p>
          <div className="flex flex-wrap gap-2">
            {owners.map((o) => (
              <button key={o} type="button" onClick={() => setChoice(o)} className={chip(choice === o)}>
                {o}
              </button>
            ))}
            <button type="button" onClick={() => setChoice(NEW)} className={chip(choice === NEW)}>
              + New person
            </button>
          </div>
        </div>

        {choice === NEW && (
          <input
            required
            autoFocus
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Person name (Mom, Brother...)"
            className={inputCls}
          />
        )}

        <input
          required
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          placeholder="Bank name"
          className={inputCls}
        />

        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">₹</span>
          <input
            type="number"
            min="0"
            required
            value={openingBalance}
            onChange={(e) => setOpeningBalance(e.target.value)}
            placeholder="Current balance"
            className={`${inputCls} pl-8`}
          />
        </div>

        {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}

        <button disabled={saving} className={primaryBtn}>
          {saving ? "Saving..." : "Add"}
        </button>
      </form>
    </div>
  );
}