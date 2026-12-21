import { bookingUrl, directionsUrl } from "../config/constants";

type SalonAction = "booking_click" | "phone_click" | "directions_click";

declare global {
  interface Window {
    gtag?: (command: "event", name: SalonAction) => void;
  }
}

// Track intent only. GlossGenius handles appointment confirmation off-site.
export function trackSalonActions() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link) return;

    if (link.href === bookingUrl) {
      window.gtag?.("event", "booking_click");
    } else if (link.protocol === "tel:") {
      window.gtag?.("event", "phone_click");
    } else if (link.href === directionsUrl) {
      window.gtag?.("event", "directions_click");
    }
  });
}
