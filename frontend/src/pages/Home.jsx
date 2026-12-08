import { useEffect, useState } from "react";
import axios from "axios";
import TransactionModal from "../components/TransactionModal";
import AddAccountModal from "../components/AddAccountModal";
import { API, rupees } from "../ui";
import DeleteModal from "../components/DeleteModal";
import { longPress } from "../longPress";
import { bankLogo } from "../banks";
import UpdatedAgo from "../components/UpdatedAgo";
import BottomBar from "../components/BottomBar";
import { useToast } from "../components/Toast";
import { rupeesInWords } from "../words";


const APP_NAME = "VKS VAULT"; 

const AVATARS = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
];
const avatarFor = (name) =>
  AVATARS[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % AVATARS.length];

function useTheme() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const Sun = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" {...icon}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" {...icon}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);
const Plus = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" {...icon}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Chevron = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    {...icon}
    className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const iconBtn =
  "grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10";

function BankLogo({ name }) {
  const logo = bankLogo(name);
  if (logo) {
    return (
      <div className="mb-4 grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-slate-200 dark:ring-white/10">
        <img
          src={logo}
          alt={name}
          draggable="false"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  return (
    <div
      className={`mb-4 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${avatarFor(name)} text-sm font-bold text-white`}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

function MiniLogo({ name }) {
  const logo = bankLogo(name);
  return logo ? (
    <img
      src={logo}
      alt={name}
      draggable="false"
      className="h-5 w-5 rounded-full bg-white object-contain p-0.5 ring-2 ring-teal-600"
    />
  ) : (
    <span
      className={`grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br ${avatarFor(name)} text-[9px] font-bold text-white ring-2 ring-teal-600`}
    >
      {name[0].toUpperCase()}
    </span>
  );
}

export default function Hpme() {
  const [dark, toggleTheme] = useTheme();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [closedOwners, setClosedOwners] = useState([]);
  const [toDelete, setToDelete] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const toast = useToast();

  const fetchAccounts = () => {
    axios
      .get(`${API}/accounts/activity`)
      .then((r) => setLastUpdated(r.data.at))
      .catch(() => {});
    return axios
      .get(`${API}/accounts`)
      .then((res) => {
        setAccounts(res.data);
        setError("");
      })
      .catch(() => setError("Could not load accounts. Is the server running?"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const total = accounts.reduce((s, a) => s + a.balance, 0);
  const owners = [...new Set(accounts.map((a) => a.owner))];
  const biggest = accounts.reduce(
    (m, a) => (a.balance > (m?.balance ?? -1) ? a : m),
    null,
  );
  const share =
    total > 0 && biggest ? Math.round((biggest.balance / total) * 100) : 0;

  const toggleOwner = (o) =>
    setClosedOwners((prev) =>
      prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o],
    );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />

      {/* Top nav */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 font-bold text-white shadow-lg shadow-emerald-500/30">
              {APP_NAME[0]}
            </div>
            <span className="text-lg font-semibold tracking-tight">
              {APP_NAME}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={iconBtn}
              aria-label="Toggle theme"
            >
              {dark ? <Sun /> : <Moon />}
            </button>
            <button
              onClick={() => setShowAdd(true)}
              className="flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:brightness-110 active:scale-95 md:px-4"
            >
              <Plus />
              <span className="hidden md:inline">Add bank</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto grid max-w-6xl gap-6 px-4 py-6 md:px-6 md:py-8 lg:grid-cols-[380px_1fr] lg:items-start lg:gap-8">
        {/* Total card (sticky on large screens) */}
        <section className="lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl shadow-emerald-900/20 md:p-8">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
            <p className="text-sm font-medium text-white/70">
              Total family money
            </p>

            <div className="flex items-center gap-5">
              <h1 className="mt-2 text-4xl font-bold tabular-nums tracking-tight md:text-5xl">
                {rupees(total)}
              </h1>

              <p className="mt-2 text-[11px] text-white/60">
                <UpdatedAgo at={lastUpdated} />
              </p>
            </div>

            <p className="mt-1 text-[12px] text-white/70 first-letter:uppercase">
              {rupeesInWords(total)}
            </p>

            <div className="mt-6 flex gap-2 text-xs font-medium">
              <span className="flex items-center gap-2 rounded-full bg-white/15 py-1 pl-1.5 pr-3 backdrop-blur">
                <span className="flex items-center">
                  <span className="mr-1 ml-1">{accounts.length} banks</span>
                  {accounts.slice(0, 5).map((a, i) => (
                    <span
                      key={a._id}
                      className={`${i > 0 ? "-ml-1.5" : ""} ${i >= 3 ? "hidden md:block" : ""}`}
                    >
                      <MiniLogo name={a.bankName} />
                    </span>
                  ))}
                </span>
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur">
                {owners.length} {owners.length === 1 ? "person" : "people"}
              </span>
            </div>
          </div>
        </section>

        {/* People and banks */}
        <section className="space-y-4">
          {error && (
            <p className="rounded-xl bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          {loading && (
            <div className="grid grid-cols-2 gap-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/5"
                />
              ))}
            </div>
          )}

          {!loading && !error && accounts.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-white/15 dark:text-slate-400">
              No banks yet. Tap <b>Add bank</b> to start.
            </div>
          )}

          {owners.map((o) => {
            const open = !closedOwners.includes(o);
            const list = accounts.filter((a) => a.owner === o);
            const sub = list.reduce((s, a) => s + a.balance, 0);
            return (
              <div
                key={o}
                className="rounded-3xl border border-slate-200 bg-white/60 p-2 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]"
              >
                <button
                  onClick={() => toggleOwner(o)}
                  className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-slate-100/70 dark:hover:bg-white/5"
                >
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${avatarFor(o)} font-bold text-white`}
                  >
                    {o[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{o}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {list.length} {list.length === 1 ? "bank" : "banks"} ·{" "}
                      {rupees(sub)}
                    </p>
                  </div>
                  <Chevron open={open} />
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-2 gap-3 p-2 md:gap-4 xl:grid-cols-3">
                      {list.map((a) => (
                        <button
                          key={a._id}
                          {...longPress(
                            () => setToDelete(a),
                            () => setSelected(a),
                          )}
                          className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 select-none"
                        >
                          <BankLogo name={a.bankName} />
                          <p className="truncate text-sm uppercase text-slate-500 dark:text-slate-400">
                            {a.bankName}
                          </p>
                          <p className="mt-0.5 text-lg font-semibold tabular-nums md:text-xl">
                            {rupees(a.balance)}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      <div className="h-24" />
      <BottomBar />

      {selected && (
        <TransactionModal
          account={selected}
          onClose={() => setSelected(null)}
          onDone={({ type, amount }) => {
            const next =
              selected.balance + (type === "credit" ? amount : -amount);
            toast({
              kind: type,
              title: `${rupees(amount)} ${type === "credit" ? "added to" : "taken from"} ${selected.bankName.toUpperCase()}`,
              message: `${selected.owner} · New balance ${rupees(next)}`,
            });
            setSelected(null);
            fetchAccounts();
          }}
        />
      )}
      {showAdd && (
        <AddAccountModal
          owners={owners}
          onClose={() => setShowAdd(false)}
          onDone={({ owner, bankName, openingBalance }) => {
            toast({
              kind: "bank",
              title: `${bankName.toUpperCase()} added`,
              message: `${owner} · Opening balance ${rupees(openingBalance)}`,
            });
            setShowAdd(false);
            fetchAccounts();
          }}
        />
      )}
      {toDelete && (
        <DeleteModal
          account={toDelete}
          onClose={() => setToDelete(null)}
          onDone={() => {
            toast({
              kind: "removed",
              title: `${toDelete.bankName.toUpperCase()} removed`,
              message: `${toDelete.owner}'s bank was deleted`,
            });
            setToDelete(null);
            fetchAccounts();
          }}
        />
      )}
    </div>
  );
}
