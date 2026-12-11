// Datos embebidos: feriados y vacaciones escolares de Sachsen para 2027.
// Fuentes: Sächsisches Feiertagsgesetz (SächsSFG § 1), feiertagskalender.org
// (de-sn/2027), deutschland-schulferien.de (Sachsen), KMK Ferienregelung.
// Fechas fijas: la app funciona sin conexión.

window.DATEN = {
  stand: "11.12.2026",

  // --- Gesetzliche Feiertage in Sachsen 2027 ---
  feiertage: [
    { name: "Neujahr",            von: "2027-01-01", bis: "2027-01-01", art: "landesweit" },
    { name: "Karfreitag",         von: "2027-03-26", bis: "2027-03-26", art: "landesweit" },
    { name: "Ostermontag",        von: "2027-03-29", bis: "2027-03-29", art: "landesweit" },
    { name: "Tag der Arbeit",     von: "2027-05-01", bis: "2027-05-01", art: "landesweit" },
    { name: "Christi Himmelfahrt",von: "2027-05-06", bis: "2027-05-06", art: "landesweit" },
    { name: "Pfingstmontag",      von: "2027-05-17", bis: "2027-05-17", art: "landesweit" },
    { name: "Fronleichnam",       von: "2027-05-27", bis: "2027-05-27", art: "regional",
      hinweis: "Solo en algunas localidades (de mayoría católica)" },
    { name: "Tag der Deutschen Einheit", von: "2027-10-03", bis: "2027-10-03", art: "landesweit" },
    { name: "Reformationstag",    von: "2027-10-31", bis: "2027-10-31", art: "landesweit" },
    { name: "Buß- und Bettag",    von: "2027-11-17", bis: "2027-11-17", art: "landesweit" },
    { name: "1. Weihnachtstag",   von: "2027-12-25", bis: "2027-12-25", art: "landesweit" },
    { name: "2. Weihnachtstag",   von: "2027-12-26", bis: "2027-12-26", art: "landesweit" }
  ],

  // --- Schulferien in Sachsen (Ferienabschnitte um das Jahr 2027) ---
  ferien: [
    { name: "Weihnachtsferien", von: "2026-12-23", bis: "2027-01-02",
      hinweis: "Empieza en diciembre de 2026" },
    { name: "Winterferien",     von: "2027-02-08", bis: "2027-02-19" },
    { name: "Osterferien",      von: "2027-03-26", bis: "2027-04-02" },
    { name: "Sommerferien",     von: "2027-07-10", bis: "2027-08-20" },
    { name: "Herbstferien",     von: "2027-10-11", bis: "2027-10-23" },
    { name: "Weihnachtsferien", von: "2027-12-23", bis: "2028-01-01",
      hinweis: "Termina en enero de 2028" }
  ],

  hinweise: [
    "En Sachsen no hay Pfingstferien.",
    "Fronleichnam es festivo solo en algunas localidades.",
    "El 8 de marzo (Frauentag) no es festivo en Sachsen."
  ]
};
