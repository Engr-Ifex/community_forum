import { useEffect, useState } from "react";

const SLOW_AFTER_MS = 4000;

const Loader = () => {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER_MS);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      className="inline-flex flex-col items-center gap-3 text-sm text-slate-600"
    >
      <span
        aria-hidden="true"
        className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600 motion-reduce:animate-none"
      />
      <span>
        {isSlow ? "Waking up the server. This can take up to a minute." : "Loading..."}
      </span>
    </div>
  );
};

export default Loader;
