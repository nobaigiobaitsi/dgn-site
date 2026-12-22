export const company = {
  email: 'dgn.construction@gmail.com',
  phones: ['+30 210 652 5754', '+30 693 258 0900'],
  map: 'https://www.google.com/maps/search/?api=1&query=Κω+13,+15562,+Αθήνα,+Ελλάδα',
  street: { el: 'Κω 13', en: '13 Ko Street' },
  city: { el: '155 62 Αθήνα', en: '155 62 Athens, Greece' },
};

export const telephoneLink = (phone) => 'tel:' + phone.replaceAll(' ', '');
