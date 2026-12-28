type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push?: Pixel;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Pixel;
    glowMarketingConsent?: boolean;
  }
}

const id = import.meta.env.PUBLIC_META_PIXEL_ID;
let active = false;

export function initializePixel() {
  if (!id || !/^[1-9]\d{4,19}$/.test(id)) return;

  function consent(granted: boolean) {
    if (!granted) {
      if (active) window.fbq?.("consent", "revoke");
      active = false;
      return;
    }
    if (active) return;
    if (!window.fbq) {
      const pixel: Pixel = Object.assign(function (...args: unknown[]) {
        if (pixel.callMethod) pixel.callMethod(...args);
        else pixel.queue.push(args);
      }, { queue: [] as unknown[][], loaded: true, version: "2.0" });
      pixel.push = pixel;
      window.fbq = pixel;
      pixel("set", "autoConfig", false, id);
      pixel("init", id);
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.append(script);
    }
    active = true;
    window.fbq("consent", "grant");
    window.fbq("trackSingle", id, "PageView");
  }

  window.addEventListener("glow:marketing-consent", event => {
    consent(event instanceof CustomEvent && event.detail === true);
  });
  consent(window.glowMarketingConsent === true);
}

export function trackPixel(name: string, params: Record<string, string>) {
  if (active) window.fbq?.("trackSingleCustom", id, name, params);
}
