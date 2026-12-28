# Glow Salon 2027 pilot

## Measurement

The shared layout uses the existing Partytown GA4 property (G-YJS85CR3ET). Do not install a second Google tag or duplicate these events in Tag Manager.

| Event | Trigger | Reporting |
| --- | --- | --- |
| `service_view` | One per service page load, including galleries, the service index and local hair landing page | Interest |
| `booking_click` | GlossGenius services link, excluding gift cards | Booking intent only |
| `phone_click`, `directions_click` | Phone link or directions to Glow | Intent only |
| `bridal_quote_click` | Quote link to `/contact/?service=bridal#contact-form` | Intent only |
| `bridal_consultation_click` | Glow's Calendly link | Intent only |
| `bridal_inquiry_submit`, `contact_form_submit` | Formspree returns HTTP success and JSON `ok: true` | Bridal or other inquiry, mutually exclusive |

Register `service_category` as an event-scoped GA4 custom dimension for views and booking clicks. Values are `all`, `hair`, `haircuts`, `hair_color`, `nails`, `makeup`, `waxing`, `bridal` and the booking fallback `general`. No event confirms an appointment. Reconcile completed appointments separately with GlossGenius or Calendly records.

## Campaign links

Use fixed campaign names, for example
- `/services/hair-color-carmel-in/?utm_source=google&utm_medium=cpc&utm_campaign=hair_color_2027`
- `/services/bridal/?utm_source=instagram&utm_medium=paid_social&utm_campaign=bridal_2027&utm_content=reel`

The latest tagged landing replaces tab session attribution. Only the five standard UTM keys with approved words from `CampaignAttribution.astro` and bounded, mixed-case alphanumeric click IDs (`gclid`, `gbraid`, `wbraid`, `fbclid`, allowing hyphens and underscores) qualify. Duplicate keys, unfamiliar words and long digit runs in IDs are discarded. Do not put customer information, dynamic search terms or form values in campaign links. Review new naming conventions before launch. Unsupported query parameters are removed before tags run. A blocked session store limits forwarding to the current page. Existing destination parameters and fragments take precedence. Confirm the providers retain the tags in their reports.

## External setup for the account owners

1. Confirm consent and privacy requirements for analytics, attribution storage and advertising before enabling campaigns. Verify GA4 DebugView on staging. Disable overlapping automatic form interaction and outbound conversion rules. Exclude personally identifying data from tag configuration and automatic collection.
2. Link GA4 to Google Ads, enable auto-tagging, and import the intended inquiry key events once as leads. Keep clicks and views secondary. Check the count setting for leads and remove duplicate conversion rules before bidding.
3. For Instagram, leave `PUBLIC_META_PIXEL_ID` unset until the consent manager is connected. Set only the numeric public Pixel ID at build time. Never add an access token. Set `window.glowMarketingConsent = true` before initialization only for a stored grant. On consent changes dispatch `window.dispatchEvent(new CustomEvent("glow:marketing-consent", { detail: granted }))` with a boolean, including false for withdrawal. Persist the decision in the consent manager. No pre-consent events are replayed. Verify PageView and matching custom events in Meta Test Events. Disable automatic events and advanced matching. Create lead conversions from confirmed inquiry events only.
4. Keep the Formspree endpoint and spam controls. Verify notifications and allowed domains using an isolated test form. Names, emails, messages and wedding details belong only in the POST body. Without JavaScript, native POST remains available with the service selector and message, without conditional fields or browser success tracking.

## Local checks

Use Node 24 and pnpm. Run `pnpm lint`, `pnpm build` and `node --test tests/*.mjs`. In a browser with external requests intercepted, check both sample campaigns through internal navigation, booking and consultation links. Check mobile keyboard navigation, empty fields, invalid party counts, switching service, failed responses, repeat submissions and a successful retry. Verify a single correct event and no form data in analytics. Use mocked targets only.
