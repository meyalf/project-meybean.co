import { useEffect, useState } from "react";

export default function LoadingScreen({ onDone }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 1600);
    const t2 = setTimeout(() => onDone(), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className={`loading-screen ${fading ? "loading-fade" : ""}`}>
      <div className="loading-inner">
        <img src="/meybean-logo.png" alt="Meybean" className="loading-logo" />
        <div className="loading-bar-wrap">
          <div className="loading-bar" />
        </div>
      </div>
    </div>
  );
}
