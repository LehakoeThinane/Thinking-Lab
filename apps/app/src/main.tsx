import { Capacitor } from "@capacitor/core";
import "@tl/ui/tokens.css";
import "@tl/ui/legacy.css";
import "@tl/ui/theme.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { createServices } from "./platform";

// Animations play only when the device allows movement (the live stylesheet gates them on data-anim).
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.dataset.anim = "";

void createServices().then(services => {
  createRoot(document.getElementById("root")!).render(<StrictMode><App services={services} /></StrictMode>);
  // Sync when the app opens and whenever the signal comes back (docs/system-design.md, section 9).
  const sync = () => void services.syncNow().catch(() => {});
  sync();
  addEventListener("online", sync);
});

// Capacitor already ships the complete app. Only install the offline shell in production browsers.
if (import.meta.env.PROD && "serviceWorker" in navigator && !Capacitor.isNativePlatform()) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("./sw.js").catch(() => {
      console.warn("Offline setup was unavailable. The online app can still be used.");
    });
  }, { once: true });
}
