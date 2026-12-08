/**
 * Parse numeric fee amount from a currency string like "$95".
 */
export function parseFee(fee) {
  const numeric = Number.parseFloat(String(fee || "0").replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

/**
 * Filter and sort doctors by search query, specialty, visit mode, and sort criterion.
 */
export function filterDoctors(
  doctors,
  { query = "", specialty = "all", mode = "all", sortBy = "rating" } = {}
) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = doctors.filter((doctor) => {
    const matchesSpecialty = specialty === "all" || doctor.specialty === specialty;
    if (!matchesSpecialty) return false;

    const matchesMode = mode === "all" || (doctor.modes || []).includes(mode);
    if (!matchesMode) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      doctor.name,
      doctor.specialty,
      doctor.clinic,
      doctor.location,
      ...(doctor.insurances || []),
      ...(doctor.languages || []),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === "fee-asc") {
    sorted.sort((a, b) => parseFee(a.fee) - parseFee(b.fee) || b.rating - a.rating);
  } else if (sortBy === "slots") {
    sorted.sort((a, b) => b.slots.length - a.slots.length || b.rating - a.rating);
  } else {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}
