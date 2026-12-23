export const chapters = [
  {
    start: 0,
    at: 0.203,
    name: ['Μελέτη', 'Design'],
    heading: ['Η μελέτη', 'Design'],
    body: [
      'Πριν από την πρώτη εκσκαφή, σχεδιάζουμε πού θα περάσουν οι σωληνώσεις και τα καλώδια.',
      'Before we break ground, we mark out the routes for pipes and cables on the plans.',
    ],
  },
  {
    start: 0.225,
    at: 0.328,
    name: ['Σκελετός', 'Structure'],
    heading: ['Ο σκελετός', 'The structure'],
    body: [
      'Μετά τη θεμελίωση, κατασκευάζουμε τον σκελετό των δύο πτερύγων γύρω από το αίθριο.',
      'Once the foundations are in place, we build the frame of each wing around the courtyard.',
    ],
  },
  {
    start: 0.405,
    at: 0.491,
    name: ['Υδραυλικά', 'Plumbing'],
    heading: ['Οι σωληνώσεις', 'Pool pipework'],
    body: [
      'Ελέγχουμε τη στεγανότητα του δικτύου της πισίνας πριν καλύψουμε τις σωληνώσεις.',
      'We test the pool pipes for leaks before covering them.',
    ],
  },
  {
    start: 0.537,
    at: 0.635,
    name: ['Κλιματισμός', 'Cooling'],
    heading: ['Ο κλιματισμός', 'Air conditioning'],
    body: [
      'Τοποθετούμε τους αεραγωγούς πάνω από τις ψευδοροφές. Ορατά μένουν μόνο τα στόμια.',
      'We run the ducts above the suspended ceilings. Only the vents remain visible.',
    ],
  },
  {
    start: 0.669,
    at: 0.774,
    name: ['Φωτισμός', 'Lighting'],
    heading: ['Ο φωτισμός', 'Lighting'],
    body: [
      'Ενσωματώνουμε τον φωτισμό στην εσοχή ανάμεσα στην πέτρα και το γυαλί.',
      'We recess the lighting where the stone cladding meets the glass.',
    ],
  },
  {
    start: 0.812,
    at: 0.948,
    name: ['Παράδοση', 'Handover'],
    heading: ['Η παράδοση', 'Handover'],
    body: [
      'Πριν παραδώσουμε τα κλειδιά, ελέγχουμε κάθε εγκατάσταση με βάση τη μελέτη.',
      'Before we hand over the keys, we test each system against the original design.',
    ],
  },
];

export function chapterAt(p) {
  return chapters.findLastIndex((c) => p >= c.start);
}
