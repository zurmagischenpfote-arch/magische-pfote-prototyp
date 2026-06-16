// ===== Mock Daten — Magische Pfote =====

window.MP_DATA = {
  user: {
    id: "diana",
    name: "Diana",
    initial: "D",
    business: "Zur Magischen Pfote™",
    location: "Köln-Ehrenfeld",
    color1: "#D4527A",
    color2: "#8B2252",
  },

  // Team-Mitarbeiterinnen
  employees: [
    { id: "laura", name: "Laura", initial: "L", color1: "#8FA68E", color2: "#3D5A41" },
    { id: "sina",  name: "Sina",  initial: "S", color1: "#7B8FA6", color2: "#2E4258" },
  ],

  // Termine der Mitarbeiterinnen
  employeeAppointments: {
    laura: [
      { id: "l1", time: "08:00", end: "08:45", customerName: "Familie Koch",    pets: ["Bello"],          area: "Nippes",             kind: "Gassi",    note: "" },
      { id: "l2", time: "10:30", end: "11:00", customerName: "Frau Zimmer",     pets: ["Cleo"],           area: "Sülz",               kind: "Hausbesuch", note: "Futter im Schrank" },
      { id: "l3", time: "14:00", end: "15:00", customerName: "Herr Braun",      pets: ["Rocky", "Kira"],  area: "Ehrenfeld",          kind: "Gassi",    note: "Beide zusammen" },
      { id: "l4", time: "17:30", end: "18:00", customerName: "Familie Koch",    pets: ["Bello"],          area: "Nippes",             kind: "Gassi",    note: "Abendrunde" },
    ],
    sina: [
      { id: "s1", time: "07:00", end: "07:30", customerName: "Frau Adler",      pets: ["Nala"],           area: "Lindenthal",         kind: "Gassi",    note: "Frühschicht" },
      { id: "s2", time: "09:00", end: "10:00", customerName: "Familie Lange",   pets: ["Max", "Maus"],    area: "Klettenberg",        kind: "Hausbesuch", note: "" },
      { id: "s3", time: "12:00", end: "12:30", customerName: "Frau Adler",      pets: ["Nala"],           area: "Lindenthal",         kind: "Gassi",    note: "" },
      { id: "s4", time: "15:30", end: "16:30", customerName: "Herr Jung",       pets: ["Sam"],            area: "Belgisches Viertel", kind: "Gassi",    note: "Mag keine Fahrräder" },
    ],
  },

  // Blockierungen pro Person (als { id, date, label } — date als "YYYY-MM-DD")
  blockedSlots: {
    diana: [
      { id: "bd1", date: "2026-05-23", label: "Zahnarzt" },
    ],
    laura: [
      { id: "bl1", date: "2026-05-24", label: "Urlaub" },
      { id: "bl2", date: "2026-05-25", label: "Urlaub" },
    ],
    sina: [],
  },

  today: {
    date: "Donnerstag, 21. Mai",
    appointmentsCount: 6,
    kmCount: 38,
    monthIncome: 2860,
    keysHeld: 7,
  },

  customers: [
    {
      id: "c1",
      name: "Familie Hoffmann",
      area: "Lindenthal",
      lastVisit: "vor 2 Tagen",
      keys: true,
      color1: "#C97B5C", color2: "#4D2235",
      pets: [
        { id: "p1", name: "Bruno", species: "Hund", breed: "Labrador", age: "6 J.", initial: "B",
          color1: "#C97B5C", color2: "#7A3422",
          birthday: "12.07.",
          meds: [{ name: "Cosequin", dose: "1 Kapsel", time: "Morgens" }],
          notes: "Mag keine Fremden im Treppenhaus. Bei Regen Handtuch im Flur." },
      ],
    },
    {
      id: "c2",
      name: "Frau Berger",
      area: "Sülz",
      lastVisit: "Gestern",
      keys: true,
      color1: "#8FA68E", color2: "#3D5A41",
      pets: [
        { id: "p2", name: "Mimi", species: "Katze", breed: "BKH",   age: "9 J.", initial: "M",
          color1: "#8FA68E", color2: "#3D5A41",
          birthday: "03.06.",
          meds: [{ name: "Felimazole", dose: "1/2 Tablette", time: "Morgens & Abends" }],
          notes: "Schüchtern. Erst rufen, dann ins Schlafzimmer. Nassfutter im Kühlschrank." },
        { id: "p3", name: "Luna", species: "Katze", breed: "Maine Coon", age: "4 J.", initial: "L",
          color1: "#A89684", color2: "#5C4838",
          birthday: "18.11.",
          meds: [],
          notes: "Verspielt. Federspielzeug auf dem Sideboard." },
      ],
    },
    {
      id: "c3",
      name: "Herr Schmidt",
      area: "Ehrenfeld",
      lastVisit: "vor 4 Tagen",
      keys: false,
      color1: "#C9A458", color2: "#7A5E1F",
      pets: [
        { id: "p4", name: "Charlie", species: "Hund", breed: "Beagle", age: "3 J.", initial: "C",
          color1: "#C9A458", color2: "#7A5E1F",
          birthday: "27.05.",
          meds: [],
          notes: "Hat einen Maulkorb für die Bahn (Garderobe). Sehr neugierig — Leine kurz halten." },
      ],
    },
    {
      id: "c4",
      name: "Familie Köhler",
      area: "Nippes",
      lastVisit: "Heute geplant",
      keys: true,
      color1: "#B8869B", color2: "#5C3344",
      pets: [
        { id: "p5", name: "Pippa", species: "Kaninchen", breed: "Zwergwidder", age: "2 J.", initial: "P",
          color1: "#B8869B", color2: "#5C3344",
          birthday: "09.09.",
          meds: [],
          notes: "Gehege im Wohnzimmer. Heu auffüllen, Wasserflasche prüfen." },
        { id: "p6", name: "Mochi", species: "Kaninchen", breed: "Zwergwidder", age: "2 J.", initial: "M",
          color1: "#D4A5B3", color2: "#6D3B53",
          birthday: "09.09.",
          meds: [],
          notes: "Geschwister von Pippa. Beide gemeinsam füttern." },
      ],
    },
    {
      id: "c5",
      name: "Familie Müller",
      area: "Belgisches Viertel",
      lastVisit: "vor 1 Woche",
      keys: true,
      color1: "#7B8FA6", color2: "#2E4258",
      pets: [
        { id: "p7", name: "Theo", species: "Hund", breed: "Mischling", age: "8 J.", initial: "T",
          color1: "#7B8FA6", color2: "#2E4258",
          birthday: "14.02.",
          meds: [{ name: "Carprodyl", dose: "1 Tablette", time: "Abends" }],
          notes: "Senior, ruhig. Kurze Runde, max. 20 Min. Wasserschüssel auf dem Balkon." },
        { id: "p8", name: "Findus", species: "Katze", breed: "EKH", age: "5 J.", initial: "F",
          color1: "#D4906A", color2: "#7A4128",
          birthday: "21.10.",
          meds: [],
          notes: "Frisst nur am Fenster. Nicht streicheln vor dem Fressen." },
      ],
    },
    {
      id: "c6",
      name: "Frau Weiß",
      area: "Klettenberg",
      lastVisit: "Vor 3 Tagen",
      keys: true,
      color1: "#9F7B9C", color2: "#4E2F4A",
      pets: [
        { id: "p9", name: "Pearl", species: "Katze", breed: "Perser", age: "11 J.", initial: "P",
          color1: "#9F7B9C", color2: "#4E2F4A",
          birthday: "30.05.",
          meds: [{ name: "Vetmedin", dose: "1/2 Tablette", time: "Morgens" }],
          notes: "Sehr alt, ruhig. Bürsten falls Zeit. Tabletten in Leberwurst." },
      ],
    },
  ],

  // Heutiger Tag — Termine
  todayAppointments: [
    { id: "t1", time: "07:30", end: "08:00", customerId: "c1", customerName: "Familie Hoffmann",
      pets: ["Bruno"], area: "Lindenthal", duration: 30, kind: "Gassi", note: "Morgenspaziergang" },
    { id: "t2", time: "09:15", end: "10:00", customerId: "c4", customerName: "Familie Köhler",
      pets: ["Pippa", "Mochi"], area: "Nippes", duration: 45, kind: "Hausbesuch", note: "Heu auffüllen" },
    { id: "t3", time: "11:30", end: "12:30", customerId: "c5", customerName: "Familie Müller",
      pets: ["Theo", "Findus"], area: "Belgisches Viertel", duration: 60, kind: "Hausbesuch + Gassi", note: "Theo: Tablette abends" },
    { id: "t4", time: "13:30", end: "14:00", customerId: "c2", customerName: "Frau Berger",
      pets: ["Mimi", "Luna"], area: "Sülz", duration: 30, kind: "Hausbesuch", note: "Mimi: Felimazole" },
    { id: "t5", time: "16:00", end: "16:45", customerId: "c1", customerName: "Familie Hoffmann",
      pets: ["Bruno"], area: "Lindenthal", duration: 45, kind: "Gassi", note: "Längere Runde Stadtwald" },
    { id: "t6", time: "18:30", end: "19:00", customerId: "c6", customerName: "Frau Weiß",
      pets: ["Pearl"], area: "Klettenberg", duration: 30, kind: "Hausbesuch", note: "Vetmedin morgen früh" },
  ],

  // Wochenvorschau Counts
  week: [
    { day: "Mo", date: 19, count: 4 },
    { day: "Di", date: 20, count: 5 },
    { day: "Mi", date: 21, count: 6, today: true },
    { day: "Do", date: 22, count: 5 },
    { day: "Fr", date: 23, count: 7 },
    { day: "Sa", date: 24, count: 3 },
    { day: "So", date: 25, count: 2 },
  ],

  birthdays: [
    { petName: "Charlie", owner: "Herr Schmidt", date: "27.05.", days: 6 },
    { petName: "Pearl",   owner: "Frau Weiß",    date: "30.05.", days: 9 },
    { petName: "Mimi",    owner: "Frau Berger",  date: "03.06.", days: 13 },
  ],

  todayMeds: [
    { petName: "Mimi",    owner: "Frau Berger",   med: "Felimazole",  dose: "1/2 Tab.", time: "13:30", color1: "#8FA68E", color2: "#3D5A41" },
    { petName: "Theo",    owner: "Familie Müller", med: "Carprodyl",   dose: "1 Tab.",   time: "11:30", color1: "#7B8FA6", color2: "#2E4258" },
    { petName: "Bruno",   owner: "Familie Hoffmann", med: "Cosequin",  dose: "1 Kapsel", time: "07:30", color1: "#C97B5C", color2: "#7A3422", done: true },
  ],

  invoiceDraft: {
    customerName: "Familie Müller",
    customerAddr: "Aachener Str. 142, 50931 Köln",
    invoiceNo: "2026-047",
    serviceDate: "Mai 2026",
    dueDate: "15.06.2026",
    items: [
      { desc: "Hausbesuch 30 Min. (Theo + Findus)", qty: 8, unit: 18.00 },
      { desc: "Gassi 60 Min. (Theo)",               qty: 5, unit: 24.00 },
      { desc: "Medikamentengabe (Carprodyl)",        qty: 8, unit:  3.50 },
      { desc: "Wochenend-Zuschlag",                  qty: 2, unit:  6.00 },
    ],
    taxRate: 0, // Kleinunternehmerregelung
  },

  // Steuer / Finances (Kleinunternehmer §19 UStG)
  tax: {
    year: 2026,
    limitKU: 22000,        // Kleinunternehmer Grenze (alt) – Stand 2026: 25.000
    limitKUNext: 25000,    // wir nutzen die aktuelle Grenze
    ytdRevenue: 9842.50,   // Einnahmen YTD
    ytdExpenses: 1284.20,  // Ausgaben YTD
    quarters: [
      { q: "Q1", label: "Jan – Mär", revenue: 4280.00, invoices: 24, paid: true },
      { q: "Q2", label: "Apr – Jun", revenue: 5562.50, invoices: 18, paid: false, partial: true },
      { q: "Q3", label: "Jul – Sep", revenue: 0,       invoices: 0,  upcoming: true },
      { q: "Q4", label: "Okt – Dez", revenue: 0,       invoices: 0,  upcoming: true },
    ],
    months: [
      { m: "Jan", revenue: 1380 },
      { m: "Feb", revenue: 1420 },
      { m: "Mär", revenue: 1480 },
      { m: "Apr", revenue: 1640 },
      { m: "Mai", revenue: 2860, current: true },
      { m: "Jun", revenue: 1062, partial: true },
      { m: "Jul", revenue: 0 },
      { m: "Aug", revenue: 0 },
      { m: "Sep", revenue: 0 },
      { m: "Okt", revenue: 0 },
      { m: "Nov", revenue: 0 },
      { m: "Dez", revenue: 0 },
    ],
    expenses: [
      { cat: "Fahrtkosten",      sum: 624.80, count: 18, icon: "car"  },
      { cat: "Tierbedarf & Spielzeug", sum: 184.30, count:  7, icon: "paw"  },
      { cat: "Versicherung",     sum: 320.00, count:  2, icon: "key"  },
      { cat: "Telefon & Internet", sum: 155.10, count:  5, icon: "bell" },
    ],
    recentBookings: [
      { date: "20.05.", kind: "in",  desc: "Familie Hoffmann · Mai",    sum: 432.00 },
      { date: "18.05.", kind: "out", desc: "Tankquittung · ARAL",       sum: 48.20 },
      { date: "15.05.", kind: "in",  desc: "Frau Berger · Mai",         sum: 612.50 },
      { date: "12.05.", kind: "out", desc: "Hundeleine, Halsband",      sum: 34.90 },
      { date: "08.05.", kind: "in",  desc: "Familie Müller · Mai",      sum: 384.00 },
    ],
  },

  // Vorlagen für Neue-Termine / Neue-Kunden Overlay
  termArten: [
    { id: "gassi",     label: "Gassi gehen", icon: "walk",    duration: 60, price: 24 },
    { id: "haus",      label: "Hausbesuch",  icon: "home",    duration: 30, price: 18 },
    { id: "kombi",     label: "Gassi + Haus",icon: "paw",     duration: 90, price: 36 },
    { id: "tierarzt",  label: "Tierarzt",    icon: "pill",    duration: 60, price: 30 },
    { id: "uebernacht",label: "Übernachtung",icon: "sun",     duration: 720, price: 65 },
  ],

  // Route stops (today)
  route: [
    { id: "r1", time: "07:30", customerName: "Hoffmann",  area: "Lindenthal",        km: 4.2,  pets: "Bruno" },
    { id: "r2", time: "09:15", customerName: "Köhler",    area: "Nippes",            km: 6.8,  pets: "Pippa + Mochi" },
    { id: "r3", time: "11:30", customerName: "Müller",    area: "Belgisches Viertel", km: 3.1,  pets: "Theo + Findus" },
    { id: "r4", time: "13:30", customerName: "Berger",    area: "Sülz",              km: 5.4,  pets: "Mimi + Luna" },
    { id: "r5", time: "16:00", customerName: "Hoffmann",  area: "Lindenthal",        km: 7.2,  pets: "Bruno" },
    { id: "r6", time: "18:30", customerName: "Weiß",      area: "Klettenberg",       km: 4.8,  pets: "Pearl" },
  ],
};
