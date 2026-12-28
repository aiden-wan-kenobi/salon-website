import { trackInquiry } from "./analytics";

export function setupInquiry(form: HTMLFormElement) {
  const fields = form.querySelector<HTMLFieldSetElement>(".fields")!;
  const service = form.querySelector<HTMLSelectElement>("#service")!;
  const details = form.querySelector<HTMLFieldSetElement>("#bridal-details")!;
  const button = form.querySelector("button")!;
  const status = form.querySelector<HTMLElement>('[role="status"]')!;
  const error = form.querySelector<HTMLElement>('[role="alert"]')!;

  function updateDetails() {
    details.hidden = details.disabled = service.value !== "bridal";
  }

  if (new URLSearchParams(location.search).get("service") === "bridal") {
    service.value = "bridal";
  }
  updateDetails();
  service.addEventListener("change", updateDetails);
  window.addEventListener("pageshow", updateDetails);

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    const bridal = data.get("service") === "bridal";
    fields.disabled = button.disabled = true;
    form.setAttribute("aria-busy", "true");
    error.textContent = "";
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
        redirect: "error",
        referrerPolicy: "origin",
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error();
    } catch {
      form.removeAttribute("aria-busy");
      status.textContent = "";
      error.textContent = "We couldn’t confirm your message. Check your connection and try again.";
      fields.disabled = button.disabled = false;
      button.textContent = "Try again";
      error.focus();
      return;
    }
    form.removeAttribute("aria-busy");
    status.textContent = "Thank you! Your message was sent. We’ll be in touch.";
    status.focus();
    form.reset();
    updateDetails();
    fields.hidden = button.hidden = true;
    trackInquiry(bridal);
  });
}
