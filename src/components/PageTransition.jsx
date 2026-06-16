import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }) {
  const location = useLocation();
  const [display, setDisplay] = useState(children);
  const [phase, setPhase] = useState("idle"); // idle | out | in

  useEffect(() => {
    setPhase("out");
    const t1 = setTimeout(() => {
      setDisplay(children);
      setPhase("in");
    }, 280);
    const t2 = setTimeout(() => setPhase("idle"), 560);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [location.pathname]);

  return (
    <div className={`page-transition page-transition-${phase}`}>
      {display}
    </div>
  );
}
