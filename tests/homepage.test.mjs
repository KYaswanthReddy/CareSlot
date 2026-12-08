import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { SPECIALTIES } from "../data/specialties.js";
import { DOCTORS } from "../data/doctors.js";
import { CLINICS } from "../data/clinics.js";
import { CARE_GUIDES } from "../data/resources.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { FAQS } from "../data/faqs.js";
import { filterDoctors, parseFee } from "../scripts/filters.js";
import { buildSlotKey } from "../scripts/renderDoctors.js";

const rootDir = process.cwd();

test("index.html contains all core CareSlot homepage sections and assets", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

  const requiredIds = [
    "site-header",
    "hero-search-form",
    "hero-reserve-btn",
    "specialties-grid",
    "doctors-grid",
    "doctor-mode-select",
    "doctor-sort-select",
    "quick-filter-pills",
    "clinics-grid",
    "how-it-works",
    "guides-grid",
    "testimonials-grid",
    "faq-list",
    "newsletter-form",
    "emergency-notice",
    "booking-modal",
    "guide-modal",
    "partner-modal",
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
  assert.ok(CLINICS.length >= 4);
  assert.ok(CARE_GUIDES.length >= 3);
  assert.ok(TESTIMONIALS.length >= 3);
  assert.ok(FAQS.length >= 4);

  for (const doc of DOCTORS) {
    assert.ok(doc.id && doc.name && doc.specialty && doc.slots.length > 0);
    assert.ok(Array.isArray(doc.insurances) && doc.insurances.length > 0);
    assert.ok(Array.isArray(doc.languages) && doc.languages.length > 0);
  }

  for (const clinic of CLINICS) {
    assert.ok(clinic.id && clinic.name && clinic.hours && clinic.openSlots > 0);
  }

  for (const guide of CARE_GUIDES) {
    assert.ok(guide.id && guide.title && Array.isArray(guide.checklist) && guide.checklist.length >= 3);
  }
});

test("filterDoctors filters by specialty, query, insurance, mode, and sort order", () => {
  const all = filterDoctors(DOCTORS, { query: "", specialty: "all" });
  assert.equal(all.length, DOCTORS.length);

  const cardio = filterDoctors(DOCTORS, { query: "", specialty: "Cardiology" });
  assert.ok(cardio.length >= 1);
  assert.ok(cardio.every((d) => d.specialty === "Cardiology"));

  const byClinic = filterDoctors(DOCTORS, { query: "Harborview", specialty: "all" });
  assert.equal(byClinic.length, 1);
  assert.equal(byClinic[0].id, "dr-maya-lin");

  const byInsurance = filterDoctors(DOCTORS, { query: "Medicare", specialty: "all" });
  assert.ok(byInsurance.length >= 1);
  assert.ok(byInsurance.every((d) => d.insurances.includes("Medicare")));

  const videoOnly = filterDoctors(DOCTORS, { mode: "Video" });
  assert.ok(videoOnly.length >= 1);
  assert.ok(videoOnly.every((d) => d.modes.includes("Video")));

  const byFee = filterDoctors(DOCTORS, { sortBy: "fee-asc" });
  for (let i = 1; i < byFee.length; i += 1) {
    assert.ok(parseFee(byFee[i - 1].fee) <= parseFee(byFee[i].fee));
  }
});

test("buildSlotKey creates stable doctor-slot composite keys", () => {
  assert.equal(buildSlotKey("dr-maya-lin", "10:30 AM"), "dr-maya-lin::10:30 AM");
});
