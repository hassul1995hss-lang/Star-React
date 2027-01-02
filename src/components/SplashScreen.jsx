import { useEffect, useState } from "react";
import mask from "../assets/splash-mask.png";

export default function SplashScreen() {
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t0 = Date.now();
    const MIN = 1700;
    const MAX = 7000;
    let done = false;

    function hide() {
      if (done) return;
      done = true;
      setOut(true);
      setTimeout(() => setGone(true), 650);
    }

    function ready() {
      const w = Math.max(0, MIN - (Date.now() - t0));
      setTimeout(() => {
        requestAnimationFrame(() => requestAnimationFrame(hide));
      }, w);
    }

    const dbp =
      window.StarDB && window.StarDB.ready && window.StarDB.ready.then
        ? window.StarDB.ready.then(() => {}, () => {})
        : Promise.resolve();
    const domp = new Promise((r) => {
      if (document.readyState === "complete") r();
      else window.addEventListener("load", r, { once: true });
    });

    Promise.all([dbp, domp]).then(ready);
    const maxTimer = setTimeout(hide, MAX);
    return () => clearTimeout(maxTimer);
  }, []);

  if (gone) return null;

  return (
    <div id="splash" className={out ? "out" : ""} aria-hidden="true">
      <div className="sp-mark">
        <div className="sp-logo">
          <span className="sp-img" style={{ WebkitMaskImage: `url(${mask})`, maskImage: `url(${mask})` }}></span>
        </div>
        <h1>
        Star POS
      </h1>
      </div>
    </div>
  );
}
