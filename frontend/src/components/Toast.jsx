import { createContext, useCallback, useContext, useState } from "react";

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

const STYLES = {
  credit: { bar: "bg-emerald-500", chip: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", icon: "↓" },
  debit: { bar: "bg-rose-500", chip: "bg-rose-500/15 text-rose-600 dark:text-rose-400", icon: "↑" },
  bank: { bar: "bg-teal-500", chip: "bg-teal-500/15 text-teal-600 dark:text-teal-400", icon: "+" },
  removed: { bar: "bg-slate-500", chip: "bg-slate-500/15 text-slate-600 dark:text-slate-300", icon: "✕" },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback(
    (id) => setToasts((prev) => prev.filter((t) => t.id !== id)),
    []
  );

  const toast = useCallback(
    (t) => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev.slice(-2), { id, ...t }]); // max 3 at a time
      setTimeout(() => dismiss(id), 4000);
    },
    [dismiss]
  );

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex flex-col items-center gap-2 px-4 md:items-end md:px-6">
        {toasts.map((t) => {
          const s = STYLES[t.kind] || STYLES.bank;
          return (
            <div
              key={t.id}
              role="status"
              className="animate-toast pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white/90 p-3 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90"
            >
              <div className="flex items-center gap-3">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg font-bold ${s.chip}`}>
                  {s.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  {t.message && (
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{t.message}</p>
                  )}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  aria-label="Close"
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  ✕
                </button>
              </div>
              <span className={`animate-toast-bar absolute bottom-0 left-0 h-0.5 w-full origin-left ${s.bar}`} />
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}