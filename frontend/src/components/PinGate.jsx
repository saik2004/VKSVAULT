import { useEffect, useState } from "react";
import axios from "axios";
import { API, inputCls, primaryBtn } from "../ui";

export default function PinGate({ children }) {
  const [ok, setOk] = useState(() => {
    const saved = sessionStorage.getItem("pin");
    if (saved) axios.defaults.headers.common["x-app-pin"] = saved;
    return !!saved;
  });
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const id = axios.interceptors.response.use(
      (r) => r,
      (err) => {
        if (err.response?.status === 401) {
          sessionStorage.removeItem("pin");
          setOk(false);
        }
        return Promise.reject(err);
      }
    );
    return () => axios.interceptors.response.eject(id);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    axios.defaults.headers.common["x-app-pin"] = pin;
    try {
      await axios.get(`${API}/accounts`);
      sessionStorage.setItem("pin", pin);
      setOk(true);
    } catch (err) {
      setError(err.response?.status === 401 ? "Wrong PIN" : "Could not reach the server");
    } finally {
      setBusy(false);
    }
  };

  if (ok) return children;

  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-4 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <form
        onSubmit={submit}
        className="w-full max-w-xs space-y-4 rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl dark:border-white/10 dark:bg-slate-900"
      >
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-xs font-bold text-white">
          VKS
        </div>
        <h1 className="text-lg font-semibold">Enter family PIN</h1>
        <input
          type="password"
          inputMode="numeric"
          autoFocus
          required
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="••••••"
          className={`${inputCls} text-center text-lg tracking-widest`}
        />
        {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}
        <button disabled={busy} className={primaryBtn}>
          {busy ? "Checking..." : "Unlock"}
        </button>
      </form>
    </div>
  );
}