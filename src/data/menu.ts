import type { Service } from "../utils/structuredData";

// Public GlossGenius menu, December 2026. Preserve starting prices.
function item(serviceName: string, price: string, minutes: number): Service {
  return { serviceName, price, description: `${minutes} min` };
}

const cuts = {
  title: "Cuts & styling",
  href: "/services/haircuts-carmel-in/",
  services: [
    item("Women's Haircut & Style", "$60", 60),
    item("Men's Haircut", "$35", 30),
    item("Dry Maintenance Trim", "$35", 30),
    item("Shampoo Style", "$35", 30),
    item("Shampoo Style Medium", "$50", 30),
    item("Shampoo Style Long", "$60", 30),
    item("Dry Styling - Curls or Straightening", "$35", 30),
    item("Specialty Braiding", "$30+", 30),
    item("Clip-In Extension Installation & Styling", "$55+", 60),
    item("Hair Topper Styling & Blending", "$35+", 60),
  ],
};

const kids = {
  title: "Children’s hair",
  href: "/services/hair/",
  services: [
    item("Children's Express Trim", "$25", 30),
    item("Children's Haircut", "$35", 30),
    item("Children's Haircut & Style", "$45", 45),
    item("Children's Braiding", "$25+", 30),
    item("Children's Special Occasion Style", "$45+", 60),
  ],
};

const events = {
  title: "Special occasion hair",
  href: "/services/hair/",
  services: [
    item("Special Occasion Curls & Waves", "$65", 60),
    item("Half-Up Special Occasion Style", "$75", 60),
    item("Special Occasion Updo", "$85", 60),
  ],
};

const roots = {
  title: "Color & root coverage",
  href: "/services/hair-color-carmel-in/",
  services: [
    item("Hair Color Consultation", "$0", 30),
    item("Root Coverage Express - Hairline & Part", "$65+", 60),
    item("Color Retouch & Blowout", "$115", 120),
    item("Color Retouch & Haircut", "$145", 120),
    item("All Over Color & Blowout", "$135", 120),
    item("All Over Color & Haircut", "$155", 120),
    item("Color Glaze & Blowout", "$75", 45),
    item("Color Glaze & Haircut", "$110", 60),
  ],
};

const highlights = {
  title: "Highlights & dimension",
  href: "/services/hair-color-carmel-in/",
  services: [
    item("Express Highlights", "$80", 90),
    item("Partial Highlight & Blowout", "$140", 120),
    item("Partial Highlight & Haircut", "$170+", 120),
    item("Full Highlights & Blowout", "$155", 120),
    item("Full Highlights & Haircut", "$190+", 120),
    item("Dimensional Color & Blowout", "$145", 120),
    item("Dimensional Color & Haircut", "$170", 120),
  ],
};

const treatments = {
  title: "Treatments & texture",
  href: "/services/hair/",
  services: [
    item("Clarifying Treatment", "$30", 30),
    item("Express Conditioning Treatment", "$20", 20),
    item("Bond-Building Treatment", "$25", 10),
    item("Keratin Express", "$150", 30),
    item("Keratin", "$285+", 120),
    item("Permanent Wave & Blowout", "$140", 120),
    item("Permanent Wave & Haircut", "$160", 120),
  ],
};

const nails = {
  title: "Manicures & pedicures",
  href: "/services/nails/",
  services: [
    item("Classic Manicure", "$32", 30),
    item("Gel Manicure", "$50", 60),
    item("Dip Manicure", "$60", 60),
    item("Gel-X", "$65", 75),
    item("Classic Pedicure", "$55", 45),
    item("Glow Spa Pedicure", "$68", 60),
    item("Polish Change", "$22", 30),
    item("Toenail Polish Change", "$22", 30),
  ],
};

const extras = {
  title: "Nail extras & removal",
  href: "/services/nails/",
  services: [
    item("Dip Tips", "$10", 15),
    item("French Polish Add-On", "$5", 15),
    item("Gel Add-On", "$10", 30),
    item("Paraffin Wax Add-On", "$10", 15),
    item("Shellac Removal", "$15", 30),
    item("Soak Off", "$5", 30),
  ],
};

const makeup = {
  title: "Makeup",
  href: "/services/makeup/",
  services: [
    item("Eyes-Only Makeup Application", "$45", 45),
    item("Makeup Touch-Up Service", "$50", 30),
    item("Soft Glam Makeup Application", "$85", 60),
    item("Full Glam Makeup Application", "$105", 60),
  ],
};

const skin = {
  title: "Facials & skincare",
  href: "/services/makeup/",
  services: [
    item("Express Facial", "$75", 35),
    item("Signature Glow Facial", "$125", 60),
    item("Express Dermaplaning", "$85", 35),
    item("Dermaplaning & Facial", "$140", 60),
    item("Softening Lip Treatment", "$20", 15),
  ],
};

const waxing = {
  title: "Brows & waxing",
  href: "/services/waxing-carmel-in/",
  services: [
    item("Brow Shaping", "$20", 15),
    item("Brow & Lip Wax", "$28", 15),
    item("Lip Wax", "$15", 15),
    item("Chin Wax", "$15", 15),
  ],
};

const lashes = {
  title: "Lashes",
  href: "/services/makeup/",
  services: [item("Lash Lift and Tint", "$100", 50)],
};

export const haircutGroups = [cuts, kids, events];
export const colorGroups = [roots, highlights];
export const hairGroups = [...haircutGroups, ...colorGroups, treatments];
export const nailGroups = [nails, extras];
export const waxingGroups = [waxing];
export const beautyGroups = [makeup, skin, lashes, waxing];
export const menu = [...hairGroups, ...nailGroups, ...beautyGroups];
