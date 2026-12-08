import { useState } from "react";
import axios from "axios";
import { API, rupees } from "../ui";

export default function DeleteModal({ account, onClose, onDone }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const remove = async () => {
    setBusy(true);
    try {
      await axios.delete(`${API}/accounts/${account._id}`);
      onDone();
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
        <h2 className="text-lg font-bold">Delete {account.bankName}?</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {account.owner}'s {account.bankName} ({rupees(account.balance)}) and its
          history will be removed, and the total will go down.
        </p>
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onClose} className="rounded-xl border border-slate-200 py-3 text-sm font-semibold dark:border-white/10">
            Cancel
          </button>
          <button
            onClick={remove}
            disabled={busy}
            className="rounded-xl bg-rose-600 py-3 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}