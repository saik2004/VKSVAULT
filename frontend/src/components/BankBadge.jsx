import { bankLogo } from "../banks";

const AVATARS = [
  "from-violet-500 to-fuchsia-500",
  "from-sky-500 to-cyan-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-pink-500",
];
const avatarFor = (name) =>
  AVATARS[[...name].reduce((s, c) => s + c.charCodeAt(0), 0) % AVATARS.length];

export default function BankBadge({ name }) {
  const logo = bankLogo(name);
  return logo ? (
    <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-slate-200 dark:ring-white/10">
      <img src={logo} alt={name} draggable="false" className="h-full w-full object-contain" />
    </div>
  ) : (
    <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${avatarFor(name)} text-sm font-bold text-white`}>
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}