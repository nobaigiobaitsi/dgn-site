const drawingLabel = ['Σπουδή κατοικίας', 'Residential study'];
const networkLabel = ['Ενδεικτικές διαδρομές', 'Illustrative systems'];
export const chapters = [
  {
    start: 0,
    at: 0.203,
    name: ['Σχέδιο', 'Drawing'],
    group: drawingLabel,
    heading: ['Η χάραξη', 'The outline'],
    body: [
      'Η γραμμή χαράζει την προεξοχή του ορόφου που σκιάζει τη βεράντα.',
      'The outline traces the upper floor as it projects over the terrace.',
    ],
  },
  {
    start: 0.225,
    at: 0.328,
    name: ['Υλικά', 'Materials'],
    group: drawingLabel,
    heading: ['Η όψη', 'The facade'],
    body: [
      'Σκυρόδεμα, γυαλί και ξύλο δίνουν βάθος στην όψη. Οι κατακόρυφες περσίδες φιλτράρουν το φως.',
      'Concrete, glass and timber give the facade depth. Vertical fins filter the light.',
    ],
  },
  {
    start: 0.405,
    at: 0.491,
    name: ['Νερό', 'Water'],
    group: networkLabel,
    heading: ['Νερό', 'Water'],
    body: [
      'Το νερό της πισίνας περνά από το φίλτρο και επιστρέφει από τα στόμια στην περίμετρο.',
      'Water passes through the filter and returns to the pool through inlets along its edge.',
    ],
  },
  {
    start: 0.537,
    at: 0.635,
    name: ['Κλιματισμός', 'Air'],
    group: networkLabel,
    heading: ['Κλιματισμός', 'Air conditioning'],
    body: [
      'Οι αεραγωγοί ακολουθούν τις οροφές και καταλήγουν σε γραμμικά στόμια στους δύο ορόφους.',
      'Air ducts run along the ceilings to linear diffusers on both floors.',
    ],
  },
  {
    start: 0.669,
    at: 0.774,
    name: ['Φωτισμός', 'Lighting'],
    group: networkLabel,
    heading: ['Φωτισμός', 'Lighting'],
    body: [
      'Η γραμμή φτάνει στις κρυφές πηγές φωτός, από την οροφή του ορόφου μέχρι τη βεράντα.',
      'The circuit connects concealed lights from the upper floor to the terrace.',
    ],
  },
  {
    start: 0.812,
    at: 0.948,
    name: ['Κατοικία', 'Home'],
    group: drawingLabel,
    heading: ['Στο φως', 'Into the light'],
    body: [
      'Το φως διαγράφει την πρόσοψη, περνά στη βεράντα και καθρεφτίζεται στο νερό.',
      'Light traces the facade, washes over the terrace and reflects in the pool.',
    ],
  },
];

export function chapterAt(p) {
  return chapters.findLastIndex((c) => p >= c.start);
}
