/**
 * Filter doctors by search query and active specialty.
 */
export function filterDoctors(doctors, { query = "", specialty = "all" }) {
  const normalizedQuery = query.trim().toLowerCase();

  return doctors.filter((doctor) => {
    const matchesSpecialty = specialty === "all" || doctor.specialty === specialty;
    if (!matchesSpecialty) return false;
    if (!normalizedQuery) return true;

    const searchable = [doctor.name, doctor.specialty, doctor.clinic, doctor.location]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}
