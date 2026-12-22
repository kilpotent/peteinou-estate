/* ==========================================================================
   ΣΤΟΙΧΕΙΑ ΓΡΑΦΕΙΟΥ
   Τα τηλέφωνα, το email, η διεύθυνση και τα social είναι από το σημερινό
   peteinouestate.gr. Το ωράριο και ο αριθμός ΓΕΜΗ πρέπει να επιβεβαιωθούν.
   ========================================================================== */

export const SITE = {
  name: 'Πετεινού Real Estate',
  agent: 'Μαρία Πετεινού',
  // Να επιβεβαιωθεί ο επαγγελματικός τίτλος
  agentTitle: 'Μεσίτρια Αστικών Συμβάσεων',

  phone: { display: '2231 400161', tel: '+302231400161' },
  mobile: { display: '697 4735362', tel: '+306974735362' },
  email: 'marypetinou@gmail.com',

  address: {
    street: 'Λεωνίδου & Πατρόκλου 8-10',
    city: 'Λαμία',
    zip: '35100',
    region: 'Φθιώτιδα',
  },

  // ΠΡΟΣΩΡΙΝΟ: να επιβεβαιωθεί το πραγματικό ωράριο
  hours: ['Δευτέρα – Παρασκευή: 09:00 – 17:00', 'Σάββατο: κατόπιν ραντεβού'],
  // Σύντομη μορφή για τη μπάρα στην κορυφή της σελίδας
  hoursShort: 'Δευ – Παρ: 09:00 – 17:00',

  social: {
    facebook: 'https://www.facebook.com/peteinouestate/',
    instagram: 'https://www.instagram.com/mariapeteinou/',
    x: 'https://twitter.com/marypetinou',
  },

  award: 'Χρυσή Εταιρεία',

  // Αριθμός ΓΕΜΗ για το footer. Κενό = δεν εμφανίζεται.
  gemh: '',

  // Προαιρετικό: διεύθυνση υπηρεσίας φορμών (π.χ. Formspree: "https://formspree.io/f/xxxxxxx").
  // Αν μείνει κενό, οι φόρμες ανοίγουν το πρόγραμμα email του επισκέπτη με έτοιμο μήνυμα.
  formEndpoint: '',
} as const

export const fullAddress = `${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`

export const mapsQuery = encodeURIComponent(`${SITE.address.street}, ${SITE.address.city} ${SITE.address.zip}`)
