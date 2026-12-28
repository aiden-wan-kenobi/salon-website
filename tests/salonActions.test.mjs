import assert from "node:assert/strict";
import test from "node:test";
import { BUSINESS_INFO } from "../src/config/constants.ts";
import { linkAction, serviceCategory } from "../src/utils/salonActions.ts";

const action = href => linkAction(new URL(href, BUSINESS_INFO.website), BUSINESS_INFO.website);

test("known destinations accept decorations without matching unrelated links", () => {
  assert.equal(action(BUSINESS_INFO.bookingUrl + "/?utm_source=google#menu"), "booking_click");
  assert.equal(action(BUSINESS_INFO.bridalConsultationUrl + "?utm_content=reel"), "bridal_consultation_click");
  assert.equal(action(BUSINESS_INFO.directionsUrl + "&travelmode=driving"), "directions_click");
  assert.equal(action("tel:+13178463073"), "phone_click");
  assert.equal(action("/contact/?service=bridal#contact-form"), "bridal_quote_click");
  for (const href of [
    "/contact/", BUSINESS_INFO.giftCardUrl, "https://calendly.com/another/30min",
    "https://www.google.com/maps/dir/?destination=elsewhere",
    "https://example.com/contact/?service=bridal", "https://example.com/services",
  ]) assert.equal(action(href), undefined);
});

test("only known service pages produce category values", () => {
  assert.equal(serviceCategory("/services/hair-color-carmel-in/"), "hair_color");
  assert.equal(serviceCategory("/services/bridal"), "bridal");
  assert.equal(serviceCategory("/hair-salon-carmel-in/"), "hair");
  assert.equal(serviceCategory("/services/unknown/"), undefined);
  assert.equal(serviceCategory("/contact/"), undefined);
});
