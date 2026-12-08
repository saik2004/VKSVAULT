import { Link } from "react-router-dom";

export default function BottomBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-4">
      <Link
        to="/history"
        className="pointer-events-auto flex w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white shadow-2xl shadow-black/30 ring-1 ring-white/10 transition hover:brightness-110 active:scale-[0.98] dark:bg-white dark:text-slate-900"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        History
      </Link>
    </div>
  );
}