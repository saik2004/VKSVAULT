import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API, rupees } from "../ui";
import HistoryRow from "../components/HistoryRow";
import DeleteTransactionModal from "../components/DeleteTransactionModal";
import { useToast } from "../components/Toast";

const startOfDay = (d) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

const dayLabel = (value) => {
  const date = new Date(value);
  const today = new Date();
  const diff = Math.round((startOfDay(today) - startOfDay(date)) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: date.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
  });
};

const chip = (active) =>
  `shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
    active
      ? "border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900"
      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
  }`;

export default function History() {
  const toast = useToast();
  const [owners, setOwners] = useState([]);
  const [owner, setOwner] = useState("");
  const [items, setItems] = useState([]);
  const [totals, setTotals] = useState({ in: 0, out: 0 });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const reqId = useRef(0);
  const sentinel = useRef(null);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    axios
      .get(`${API}/accounts`)
      .then((res) => setOwners([...new Set(res.data.map((a) => a.owner))]))
      .catch(() => {});
  }, []);

  const load = (pageNo, replace) => {
    const id = ++reqId.current;
    setLoading(true);
    axios
      .get(`${API}/transactions`, { params: { owner, page: pageNo } })
      .then(({ data }) => {
        if (id !== reqId.current) return;
        setItems((prev) => (replace ? data.items : [...prev, ...data.items]));
        setTotals({ in: data.totalIn, out: data.totalOut });
        setHasMore(data.hasMore);
        setPage(pageNo);
        setError("");
      })
      .catch(() => id === reqId.current && setError("Could not load history"))
      .finally(() => id === reqId.current && setLoading(false));
  };

  useEffect(() => {
    setItems([]);
    load(1, true);
  }, [owner]);

  const groups = items.reduce((acc, t) => {
    const k = dayLabel(t.date);
    (acc[k] ||= []).push(t);
    return acc;
  }, {});

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore || loading) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) load(page + 1, false);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, page, owner]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />

      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:px-6">
          <Link
            to="/"
            aria-label="Back"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            ←
          </Link>
          <h1 className="text-lg font-semibold tracking-tight">History</h1>
        </div>
      </header>

      <main className="relative mx-auto grid max-w-6xl gap-6 px-4 py-6 md:px-6 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-8">
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            <div className="rounded-2xl bg-emerald-500/10 p-4 ring-1 ring-emerald-500/20">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Total in
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums">
                {rupees(totals.in)}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-500/10 p-4 ring-1 ring-rose-500/20">
              <p className="text-xs font-medium text-rose-700 dark:text-rose-400">
                Total out
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums">
                {rupees(totals.out)}
              </p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap">
            <button onClick={() => setOwner("")} className={chip(owner === "")}>
              All
            </button>
            {owners.map((o) => (
              <button
                key={o}
                onClick={() => setOwner(o)}
                className={chip(owner === o)}
              >
                {o}
              </button>
            ))}
          </div>
        </aside>

        <section className="min-w-0">
          {error && (
            <p className="mb-3 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          {loading && items.length === 0 && (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-[68px] animate-pulse rounded-2xl bg-slate-200 dark:bg-white/5"
                />
              ))}
            </div>
          )}

          {!loading && !error && items.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-white/15 dark:text-slate-400">
              No transactions yet. Credits and debits will show up here.
            </div>
          )}

          {Object.entries(groups).map(([label, list]) => (
            <div key={label} className="mb-4">
              <h2 className="sticky top-16 z-10 -mx-1 bg-slate-50/80 px-1 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500 backdrop-blur dark:bg-slate-950/80 dark:text-slate-400">
                {label}
              </h2>
              <div className="space-y-2">
                {list.map((t) => (
                  <HistoryRow key={t._id} t={t} onDelete={setToDelete} />
                ))}
              </div>
            </div>
          ))}

          {hasMore && <div ref={sentinel} className="h-10" />}

          {loading && items.length > 0 && (
            <p className="py-4 text-center text-sm text-slate-400">
              Loading...
            </p>
          )}

          {!hasMore && items.length > 0 && (
            <p className="py-4 text-center text-xs text-slate-400">
              You're all caught up
            </p>
          )}
        </section>
      </main>

      {toDelete && (
        <DeleteTransactionModal
          t={toDelete}
          onClose={() => setToDelete(null)}
          onDone={(adjusted) => {
            toast({
              kind: "removed",
              title: `${rupees(toDelete.amount)} ${toDelete.type} deleted`,
              message: `${toDelete.bankName.toUpperCase()} · ${toDelete.owner}, balance ${adjusted ? "updated" : "unchanged"}`,
            });
            setToDelete(null);
            setItems([]);
            load(1, true);
          }}
        />
      )}
    </div>
  );
}
