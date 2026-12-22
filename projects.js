// The archive records DGN’s scope on each project, independently of the venue photography.
const categories = {
  all: ['Όλα','All'],
  living: ['Κατοικίες & ξενοδοχεία','Homes & hotels'],
  culture: ['Πολιτισμός','Culture'],
  media: ['Μέσα ενημέρωσης','Media'],
  leisure: ['Αθλητισμός & αναψυχή','Sport & leisure'],
  business: ['Κτίρια & υποδομές','Buildings & infrastructure']
};
const mech = ['Μελέτη και επίβλεψη ηλεκτρομηχανολογικών εγκαταστάσεων','Design and supervision of mechanical and electrical installations'];
const supervise = ['Επίβλεψη κατασκευής ηλεκτρομηχανολογικών εγκαταστάσεων','Supervision of mechanical and electrical installation works'];
const theatre = ['Τεχνική συμβουλευτική και έκδοση άδειας λειτουργίας','Technical consulting and operating licence support'];
const fitout = ['Κατασκευή και διαμόρφωση χώρου','Construction and interior fit-out'];
const cinema = ['Κατασκευή ηλεκτρομηχανολογικών εγκαταστάσεων','Installation of mechanical and electrical systems'];
const projects = [
  {
    id:'kythea', tag:'living', title:'Kythea Resort',
    type:['Ξενοδοχείο','Hotel'], place:['Κύθηρα','Kythera'], location:['Αγία Πελαγία, Κύθηρα','Agia Pelagia, Kythera'],
    about:['Στην Αγία Πελαγία των Κυθήρων, οι χώροι του ξενοδοχείου αναπτύσσονται σε διαδοχικά επίπεδα πάνω από τη θάλασσα. Η DGN ανέλαβε τη μελέτη των ηλεκτρομηχανολογικών εγκαταστάσεων και την επίβλεψη της κατασκευής τους.','In Agia Pelagia on the island of Kythera, the hotel steps down the hillside towards the sea. DGN designed its mechanical and electrical installations and supervised the installation work.'],
    role:mech,
    photos:[
      ['kythea-exterior','Το Kythea Resort φωτισμένο στο σούρουπο','The illuminated exterior of Kythea Resort at dusk'],
      ['kythea-pool','Η θέα από το επίπεδο της πισίνας','View from the pool terrace'],
      ['kythea-lounge','Το καθιστικό του ξενοδοχείου','Hotel lounge'],
      ['kythea-night','Η βεράντα της πισίνας το βράδυ','Pool terrace at night']
    ]
  },
  {
    id:'pallas', tag:'culture',title:['Θέατρο Παλλάς','Pallas Theatre'],
    type:['Θέατρο','Theatre'], place:['Αθήνα','Athens'],location:['Βουκουρεστίου 5, Αθήνα','5 Voukourestiou Street, Athens'],
    about:['Στο θέατρο Παλλάς, στο κέντρο της Αθήνας, η DGN υποστήριξε τεχνικά τους υπεύθυνους του χώρου και ανέλαβε τη διαδικασία έκδοσης της άδειας λειτουργίας του θεάτρου.','For the Pallas Theatre in central Athens, DGN advised the venue operators on technical matters and handled the theatre’s operating licence process.'],
    role:theatre,
    photos:[
      ['pallas-theatre','Η πλατεία και οι εξώστες του Παλλάς','The stalls and balconies of the Pallas Theatre'],
      ['pallas-foyer','Το φουαγιέ του Παλλάς','Pallas Theatre foyer'],
      ['pallas-seats','Τα καθίσματα και ο φωτισμός της πλατείας','Seating and auditorium lighting'],
      ['pallas-entry','Η φωτεινή επιγραφή του θεάτρου','The illuminated theatre sign']
    ]
  },
  {
    id:'village',tag:'culture',title:'Village Cinemas',
    type:['Κινηματογράφοι','Cinemas'],place:['Ελλάδα','Greece'],
    about:['Στα κτίρια των Village Cinemas, η DGN κατασκεύασε τις ηλεκτρομηχανολογικές εγκαταστάσεις τόσο στους χώρους των θεατών όσο και στους θαλάμους προβολής. Το έργο περιλάμβανε τις αίθουσες και τα φουαγιέ.','At Village Cinemas, DGN installed the mechanical and electrical systems in the cinema buildings, covering the public foyers, screening rooms and projection booths.'],
    role:cinema,
    photos:[
      ['village-hall','Καθίσματα και φωτισμός κλιμάκων στα Village Cinemas','Seating and aisle lighting at Village Cinemas'],
      ['village-seats','Αίθουσα κινηματογράφου από την πλευρά της οθόνης','A screening room viewed from the screen'],
      ['village-venue','Εξοπλισμός μπροστά από την πλατεία του κινηματογράφου','Equipment overlooking the auditorium']
    ]
  },
  {
    id:'greenhill',tag:'living',title:'Greenhill Voula Estates',type:['Συγκρότημα κατοικιών','Residential development'],place:['Βούλα','Voula'],
    location:['Αμαλίας Φλέμινγκ και Αθηνών, Βούλα','Amalias Fleming and Athinon, Voula'],
    about:['Η μελέτη αφορά συγκρότημα 7.000 τ.μ. με 20 διαμερίσματα, κοινόχρηστη θερμαινόμενη πισίνα, χώρους αναψυχής και επτά βίλες με ιδιωτικές πισίνες.','The 7,000 m² development was planned for 20 apartments, shared leisure areas, a heated communal pool and seven villas with private pools.'],role:mech
  },
  {
    id:'lino',tag:'living',title:['Κατοικίες στη Ληνώ','Lino Residences'],type:['Κατοικίες','Residences'],place:['Μύκονος','Mykonos'],location:['Ληνώ, Μύκονος','Lino, Mykonos'],
    about:['Στη Ληνώ της Μυκόνου, το αντικείμενο της DGN κάλυψε τη μελέτη και την επίβλεψη των εγκαταστάσεων για συγκρότημα κατοικιών με πισίνες.','DGN designed and supervised the building services for a group of residences with swimming pools in Lino on the island of Mykonos.'],role:mech
  },
  {
    id:'star',tag:'media',title:'Star Channel',type:['Τηλεοπτικός σταθμός','Television station'],place:['Κηφισιά','Kifisia'],location:['Βιλτανιώτη 36, Κάτω Κηφισιά','36 Viltanioti Street, Kato Kifisia'],
    about:['Στο κτίριο του τηλεοπτικού σταθμού στην Κάτω Κηφισιά, η DGN επέβλεψε την κατασκευή των ηλεκτρομηχανολογικών εγκαταστάσεων.','DGN oversaw the installation of the mechanical and electrical systems at the broadcaster’s premises in Kato Kifisia.'],role:supervise
  },
  {
    id:'ferrari',tag:'business',title:['Έκθεση Ferrari','Ferrari Showroom'],type:['Έκθεση & συνεργείο','Showroom & workshop'],place:['Κηφισιά','Kifisia'],
    about:['Στον ισόγειο χώρο των 1.100 τ.μ. του κτιρίου του Star Channel συνυπάρχουν η έκθεση αυτοκινήτων Ferrari και οι χώροι του συνεργείου.','The ground floor of the Star Channel building includes a 1,100 m² area for a Ferrari showroom and service workshop.'],role:supervise
  },
  {
    id:'heliport',tag:'business',title:['Ελικοδρόμιο','Rooftop heliport'],type:['Υποδομές','Infrastructure'],place:['Κηφισιά','Kifisia'],location:['Βιλτανιώτη 36, Κηφισιά','36 Viltanioti Street, Kifisia'],
    about:['Το ελικοδρόμιο βρίσκεται στο δώμα του κτιρίου της οδού Βιλτανιώτη. Η DGN ανέλαβε την επίβλεψη των ηλεκτρομηχανολογικών εργασιών για τον συγκεκριμένο χώρο.','The heliport occupies the rooftop of the building on Viltanioti Street. DGN supervised the mechanical and electrical work for the facility.'],role:supervise
  },
  {
    id:'ster',tag:'culture',title:'Ster Cinemas',type:['Κινηματογράφοι','Cinemas'],place:['Ελλάδα','Greece'],
    about:['Τα έργα της DGN για τα Ster Cinemas περιλάμβαναν τις εγκαταστάσεις στα κτίρια, τα φουαγιέ, τις κινηματογραφικές αίθουσες και τους χώρους του εξοπλισμού προβολής.','The Ster Cinemas work covered the building systems, from the entrance foyers and screening rooms to the projection booths.'],role:cinema
  },
  {
    id:'horn',tag:'culture',title:['Θέατρο Χορν','Horn Theatre'],type:['Θέατρο','Theatre'],place:['Αθήνα','Athens'],location:['Αμερικής 10, Αθήνα','10 Amerikis Street, Athens'],
    about:['Στο θέατρο της οδού Αμερικής η εταιρεία ανέλαβε τον ρόλο του τεχνικού συμβούλου και τη διαδικασία αδειοδότησης για τη λειτουργία του χώρου.','At the theatre on Amerikis Street, DGN served as a technical consultant and managed the operating licence process.'],role:theatre
  },
  {
    id:'lampeti',tag:'culture',title:['Θέατρο Λαμπέτη','Lampeti Theatre'],type:['Θέατρο','Theatre'],place:['Αθήνα','Athens'],location:['Λεωφόρος Αλεξάνδρας 106, Αθήνα','106 Alexandras Avenue, Athens'],
    about:['Η τεχνική υποστήριξη και η διαδικασία αδειοδότησης αφορούσαν δύο χώρους στη λεωφόρο Αλεξάνδρας, το θέατρο Λαμπέτη και το θερινό Λαμπέτη.','Technical consulting and licensing covered two venues on Alexandras Avenue, the Lampeti Theatre and its open-air summer stage.'],role:theatre
  },
  {
    id:'allou',tag:'leisure',title:'Allou! Fun Park',type:['Πάρκο ψυχαγωγίας','Amusement park'],place:['Αττική','Attica'],
    about:['Οι εργασίες αφορούσαν τις ηλεκτρομηχανολογικές εγκαταστάσεις του πάρκου καθώς και των παιχνιδιών του. Η DGN συμμετείχε τόσο στην κατασκευή όσο και στην επίβλεψη.','The project encompassed electromechanical installations throughout the park and on its rides. DGN worked on both installation and supervision.'],role:['Κατασκευή και επίβλεψη ηλεκτρομηχανολογικών εγκαταστάσεων','Installation and supervision of mechanical and electrical systems']
  },
  {
    id:'gym',tag:'leisure',title:['Γυμναστήριο Γλυφάδας','Glyfada Gym'],type:['Άθληση','Sports'],place:['Γλυφάδα','Glyfada'],location:['Ανδρέα Παπανδρέου 10, Γλυφάδα','10 Andrea Papandreou Street, Glyfada'],
    about:['Στη Γλυφάδα η εταιρεία ανέλαβε τις εργασίες κατασκευής και διαμόρφωσης επαγγελματικού χώρου για χρήση ως γυμναστήριο.','DGN carried out construction and fit-out work to create a gym in a commercial space in Glyfada.'],role:fitout
  },
  {
    id:'yoga',tag:'leisure',title:['Σχολή yoga','Yoga Studio'],type:['Άθληση','Sports'],place:['Ψυχικό','Psychiko'],location:['Κανάρη 1, Ψυχικό','1 Kanari Street, Psychiko'],
    about:['Η DGN ανέλαβε τις εργασίες κατασκευής και την εσωτερική διαμόρφωση της σχολής yoga στην οδό Κανάρη στο Ψυχικό.','DGN built and fitted out the yoga studio on Kanari Street in Psychiko.'],role:fitout
  },
  {
    id:'kalamata',tag:'business',title:['Δημαρχείο Καλαμάτας','Kalamata City Hall'],type:['Δημοτικό κτίριο','Municipal building'],place:['Καλαμάτα','Kalamata'],
    about:['Το έργο στο Δημαρχείο Καλαμάτας συνδύασε τη μελέτη των κτιριακών εγκαταστάσεων με την κατασκευή τους για την υποστήριξη του ηλεκτρομηχανολογικού εξοπλισμού.','The Kalamata City Hall project combined the design and construction of building installations for electromechanical equipment.'],role:['Μελέτη και κατασκευή κτιριακών εγκαταστάσεων','Design and construction of building installations']
  },
  {
    id:'alter',tag:'media',title:'Alter',type:['Τηλεοπτικός σταθμός','Television station'],place:['Περιστέρι','Peristeri'],
    about:['Η συνεργασία με την Ελεύθερη Τηλεόραση Α.Ε. αφορούσε τις εγκαταστάσεις του τηλεοπτικού σταθμού Alter στο Περιστέρι.','Work with Eleftheri Tileorasi S.A. concerned the building services at the Alter television station in Peristeri.'],role:['Ηλεκτρομηχανολογικές εγκαταστάσεις','Mechanical and electrical installations']
  },
  {
    id:'pepper',tag:'media',title:['Pepper 96.6 & Μέντα 88','Pepper 96.6 & Menta 88'],type:['Ραδιόφωνο','Radio'],place:['Μαρούσι','Marousi'],location:['Μεσογείων 174, Μαρούσι','174 Mesogeion, Marousi'],
    about:['Το έργο αφορούσε τις κτιριακές εγκαταστάσεις στον χώρο γραφείων των ραδιοφωνικών σταθμών Pepper 96.6 και Μέντα 88.','The project covered building installations at the offices of radio stations Pepper 96.6 and Menta 88.'],role:['Μελέτη και κατασκευή κτιριακών εγκαταστάσεων','Design and construction of building installations']
  }
];
