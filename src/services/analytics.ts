import { linkAction, serviceCategory } from "../utils/salonActions";
import { initializePixel, trackPixel } from "./pixel";

type SalonAction = NonNullable<ReturnType<typeof linkAction>> | "service_view"
  | "bridal_inquiry_submit" | "contact_form_submit";

declare global {
  interface Window {
    gtag?: (command: "event", name: SalonAction, params: Record<string, string>) => void;
  }
}

function track(name: SalonAction, category?: string) {
  const params: Record<string, string> = category ? { service_category: category } : {};
  // Analytics failures must never turn a successful inquiry into a retry.
  try { window.gtag?.("event", name, params); } catch { /* Tag blocked */ }
  try { trackPixel(name, params); } catch { /* Pixel blocked */ }
}

export function trackInquiry(bridal: boolean) {
  track(bridal ? "bridal_inquiry_submit" : "contact_form_submit");
}

let initialized = false;

export function trackSalonActions() {
  if (initialized) return;
  initialized = true;
  const category = serviceCategory(location.pathname);
  const campaign = new URLSearchParams(document.documentElement.dataset.campaign);
  for (const link of document.links) {
    const url = new URL(link.href);
    const action = linkAction(url, location.origin);
    if (action !== "booking_click" && action !== "bridal_consultation_click") continue;
    for (const [key, value] of campaign) {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    }
    link.href = url.href;
  }

  initializePixel();
  if (category) track("service_view", category);

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const link = event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const action = linkAction(new URL(link.href), location.origin);
    if (action) track(action, action === "booking_click" ? category ?? "general" : undefined);
  });
}
