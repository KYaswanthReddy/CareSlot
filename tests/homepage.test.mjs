import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { SPECIALTIES } from "../data/specialties.js";
import { DOCTORS } from "../data/doctors.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { FAQS } from "../data/faqs.js";
import { filterDoctors } from "../scripts/filters.js";

const rootDir = process.cwd();

test("index.html contains all core CareSlot homepage sections and assets", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

  const requiredIds = [
    "site-header",
    "hero-search-form",
    "specialties-grid",
    "doctors-grid",
    "how-it-works",
    "testimonials-grid",
    "faq-list",
    "newsletter-form",
    "booking-modal",
    "appointments-drawer",
  ];

  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing #${id} in index.html`);
  }

  const requiredStyles = [
    "./styles/tokens.css",
    "./styles/base.css",
    "./styles/components.css",
    "./styles/sections.css",
    "./styles/responsive.css",
  ];

  for (const href of requiredStyles) {
    assert.ok(html.includes(`href="${href}"`), `Missing stylesheet ${href}`);
    assert.ok(fs.existsSync(path.join(rootDir, href)), `Stylesheet file missing: ${href}`);
  }
});

test("datasets have valid non-empty records", () => {
  assert.ok(SPECIALTIES.length >= 6);
  assert.ok(DOCTORS.length >= 6);
  assert.ok(TESTIMONIALS.length >= 3);
  assert.ok(FAQS.length >= 4);

  for (const doc of DOCTORS) {
    assert.ok(doc.id && doc.name && doc.specialty && doc.slots.length > 0);
  }
});

test("filterDoctors filters by specialty and search query accurately", () => {
  const all = filterDoctors(DOCTORS, { query: "", specialty: "all" });
  assert.equal(all.length, DOCTORS.length);

  const cardio = filterDoctors(DOCTORS, { query: "", specialty: "Cardiology" });
  assert.ok(cardio.length >= 1);
  assert.ok(cardio.every((d) => d.specialty === "Cardiology"));

  const byClinic = filterDoctors(DOCTORS, { query: "Harborview", specialty: "all" });
  assert.equal(byClinic.length, 1);
  assert.equal(byClinic[0].id, "dr-maya-lin");
});
