import { useEffect, useState } from "react";

/** Wall-clock timestamp that ticks every `intervalMs` (default 1s). */
const useNow = (intervalMs = 1000) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
};

export default useNow;
