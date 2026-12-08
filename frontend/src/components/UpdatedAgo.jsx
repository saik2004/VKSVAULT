import { useEffect, useState } from "react";
import { timeAgo } from "../timeAgo";

export default function UpdatedAgo({ at }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!at) return null;

  return <>Updated {timeAgo(at, now)}</>;
}