import { BUSINESS_INFO, SERVICE_ROUTES } from "../config/constants.ts";

const categories = new Map<string, string>([
  ["/services/", "all"],
  [SERVICE_ROUTES.hair, "hair"],
  ["/hair-salon-carmel-in/", "hair"],
  ["/services/hair-gallery/", "hair"],
  ["/services/haircuts-carmel-in/", "haircuts"],
  ["/services/hair-color-carmel-in/", "hair_color"],
  [SERVICE_ROUTES.nails, "nails"],
  [SERVICE_ROUTES.makeup, "makeup"],
  ["/services/waxing-carmel-in/", "waxing"],
  [SERVICE_ROUTES.bridal, "bridal"],
  ["/services/bridal-gallery/", "bridal"],
]);

export function serviceCategory(path: string) {
  return categories.get(path.replace(/\/?$/, "/"));
}

const booking = new URL(BUSINESS_INFO.bookingUrl);
const consultation = new URL(BUSINESS_INFO.bridalConsultationUrl);
const directions = new URL(BUSINESS_INFO.directionsUrl);

function matches(url: URL, target: URL) {
  return url.origin === target.origin && !url.username && !url.password &&
    url.pathname.replace(/\/$/, "") === target.pathname.replace(/\/$/, "");
}

export function linkAction(url: URL, origin: string) {
  if (url.protocol === "tel:") return "phone_click";
  if (matches(url, booking)) return "booking_click";
  if (matches(url, consultation)) return "bridal_consultation_click";
  if (matches(url, directions) &&
      url.searchParams.get("destination") === directions.searchParams.get("destination")) {
    return "directions_click";
  }
  if (url.origin === origin && url.pathname === "/contact/" &&
      url.searchParams.get("service") === "bridal") return "bridal_quote_click";
}
