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
      'Η γραμμή ακολουθεί την ακμή της στέγης και στρίβει στη γωνία του εξώστη.',
      'The line follows the roof edge and turns the corner of the balcony.',
    ],
  },
  {
    start: 0.225,
    at: 0.328,
    name: ['Υλικά', 'Materials'],
    group: drawingLabel,
    heading: ['Η όψη', 'The facade'],
    body: [
      'Η πέτρα πλαισιώνει τη γυάλινη γωνία. Οι ξύλινες περσίδες φιλτράρουν το φως και στους δύο ορόφους.',
      'Stone frames the glazed corner. Vertical timber fins filter the light on both floors.',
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
      'Το φως κατεβαίνει στην άκρη του πέτρινου τοίχου, δίπλα στην ελιά, και καθρεφτίζεται στο νερό.',
      'Light runs down the edge of the stone wall beside the olive tree and reflects in the pool.',
    ],
  },
];

export function chapterAt(p) {
  return chapters.findLastIndex((c) => p >= c.start);
}
