import type { ReactNode } from "react";
import logo from "../assets/bma-ready-logo.png";

const logoSrc = typeof logo === "string" ? logo : logo.src;

/** Shared page frame from the Open Design screens: logo header and a centred main area. */
export function AppShell({ children, homeHref }: { children: ReactNode; homeHref?: string }) {
  const mark = (
    <img src={logoSrc} alt="BMA Ready" width={160} height={68} className="bma-app__logo" />
  );
  return (
    <div className="bma-app" lang="th">
      <header className="bma-app__header">
        {homeHref ? (
          <a href={homeHref} className="bma-app__home">
            {mark}
          </a>
        ) : (
          mark
        )}
      </header>
      <main className="bma-app__main">{children}</main>
    </div>
  );
}
