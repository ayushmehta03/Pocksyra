"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { LogoMark } from "@/components/logo-mark";
import { AnimatePresence, EASE, m, useReducedMotion } from "@/components/motion";
import { SPLASH_BG, SPLASH_LOGO_CSS } from "@/lib/splash";

/** How long the launch screen stays at least, so the animation can play once. */
const MIN_MS = 1300;
/** Never keep anyone waiting longer than this, even if the sign-in check hangs. */
const MAX_MS = 6000;

/**
 * The screen you see when you open the installed app. It takes over from the phone's own
 * launch image (the logo on the night background) and carries on with a little animation until
 * the app knows whether you are signed in. In an ordinary browser tab it never shows.
 *
 * The CSS class `launch` keeps it hidden unless the page is running as an installed app, so a
 * browser visit never flashes it before the script runs.
 */
export function LaunchGate() {
  const { loading } = useAuth();
  const reduce = useReducedMotion();
  const [minDone, setMinDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (!standalone) {
      setGone(true);
      return;
    }
    const a = setTimeout(() => setMinDone(true), reduce ? 300 : MIN_MS);
    const b = setTimeout(() => setTimedOut(true), MAX_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduce]);

  if (gone) return null;
  const show = !((minDone && !loading) || timedOut);

  return (
    <AnimatePresence onExitComplete={() => setGone(true)}>
      {show && (
        <m.div
          key="launch"
          role="status"
          aria-label="Opening Pocksyra"
          className="launch fixed inset-0 z-[100] items-center justify-center overflow-hidden"
          style={{ backgroundColor: SPLASH_BG }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="relative" style={{ width: SPLASH_LOGO_CSS, height: SPLASH_LOGO_CSS }}>
            {/* A soft green ring that ripples out from the logo, like a coin dropping. */}
            {!reduce &&
              [0, 1].map((i) => (
                <m.span
                  key={i}
                  aria-hidden
                  className="absolute inset-0 rounded-[25%] border border-[#22c55e]"
                  initial={{ opacity: 0.45, scale: 1 }}
                  animate={{ opacity: 0, scale: 2.1 }}
                  transition={{ duration: 1.6, ease: "easeOut", repeat: Infinity, delay: 0.3 + i * 0.7 }}
                />
              ))}

            {/* The logo breathes once and a highlight sweeps across it. */}
            <m.div
              className="relative h-full w-full"
              initial={{ scale: 1 }}
              animate={reduce ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
            >
              <LogoMark size={SPLASH_LOGO_CSS} className="block rounded-[22%] shadow-[0_18px_48px_-12px_rgba(34,197,94,0.35)]" />
              {!reduce && (
                <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22%]">
                  <m.span
                    className="absolute -inset-y-4 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    initial={{ x: "-150%" }}
                    animate={{ x: "400%" }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
                  />
                </span>
              )}
            </m.div>

            {/* Under the logo, so the logo itself stays exactly in the middle of the screen. */}
            <m.div
              className="absolute left-1/2 top-full mt-7 w-max -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
            >
              <p className="text-xl font-semibold tracking-tight text-[#fafafa]">Pocksyra</p>
              <p className="mt-1 text-xs text-[#a1a1aa]">Split the bill, not the friendship.</p>
            </m.div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
