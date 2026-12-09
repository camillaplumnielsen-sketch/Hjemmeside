export type RentalListing = {
  slug: string;
  name: string;
  location: string;
  address: string;
  /** Vises som tekst, fx "112 m²" eller "88–101 m²" */
  area: string;
  rooms?: number;
  rentMonthly?: number;
  deposit?: number;
  /** Vises som tekst, fx "01.02.2027" eller "Primo 2027" */
  availableFrom: string;
  description: string;
  /** Uddybende beskrivelse til detaljesidens "Om boligen"-afsnit. Falder tilbage til description, hvis ikke sat. */
  fullDescription?: string;
  images?: string[];
  /** Fuldt billedgalleri til detaljesiden. Falder tilbage til images, hvis ikke sat. */
  galleryImages?: string[];
  /** Grundplaner til detaljesiden, vises i et separat afsnit */
  floorPlans?: string[];
  /** Downloadbar PDF-plakat/brochure til detaljesiden */
  brochurePdf?: string;
};

export const rentals: RentalListing[] = [
  {
    slug: 'lindeparken-ny-noerup',
    name: 'Lindeparken II',
    location: 'Ny Nørup',
    address: 'Lindeparken',
    area: '112 m²',
    rooms: 3,
    rentMonthly: 10200,
    deposit: 30600,
    availableFrom: 'Medio 2027',
    description:
      'Boligen er under opførelse og forventes klar til indflytning medio 2027. Kontakt os for at høre nærmere om overtagelsesdato og de øvrige detaljer.',
    images: ['/images/rental-lindeparken-1.jpg', '/images/rental-lindeparken-2.jpg'],
  },
  {
    slug: 'lille-moelkaer-2-oedsted-aktuel',
    name: 'Lille Mølkær II',
    location: 'Ødsted',
    address: 'Lille Mølkær 14A/B til 20A/B, Ødsted',
    area: '88–101 m²',
    availableFrom: 'Efterår 2027',
    description:
      'Vi opfører 8 nye lejeboliger i et roligt og grønt boligområde i Ødsted. Boligerne er under opførelse og forventes klar til indflytning efterår 2027. Er du interesseret, kan du allerede nu blive skrevet på vores interesseliste – kontakt os for at høre nærmere om de enkelte boliger.',
    fullDescription:
      'Udlejningen af 8 nye lejeboliger i Ødsted „Boligudlejningsprojekt Lille Mølkær II" begynder primo 2027. Boligerne opføres i et roligt og grønt boligområde, kun omkring 10 minutters kørsel fra Vejle og 7 minutters kørsel til Egtved.\n\nBoligerne opføres som to rækkehuslænger med 4 boliger i hver, tegnet af HELLUM architects og opført af Tømrerfirmaet Brdr. Larsen. Rækkehusene er placeret med respekt for grundens terræn, og mellem de to længer ligger fælles parkering og grønne friarealer.\n\nUdearealer\n\nForan hver bolig ligger en hyggelig, sydvendt gårdhave på 48–59 m², hvor der er sol det meste af dagen. Her er det oplagte sted til morgenkaffen, frokosten i det fri eller en lun sommeraften. Bag boligen har du desuden din private altan mod nord med udsigt over den grønne kile, som giver dejlig skygge på de varmeste dage. Omkring bebyggelsen er der store fælles friarealer, som giver luft og grønne omgivelser til alle beboere.',
    images: ['/images/rental-lille-moelkaer-2-1.jpg'],
    galleryImages: [
      '/images/rental-lille-moelkaer-2-1.jpg',
      '/images/rental-lille-moelkaer-2-sandpude-2.jpg',
    ],
    floorPlans: [
      '/images/rental-lille-moelkaer-2-grundplan-1-4.jpg',
      '/images/rental-lille-moelkaer-2-grundplan-5-8.jpg',
    ],
    brochurePdf: '/documents/Lille-Moelkaer-II-plakat.pdf',
  },
];

export function formatDKK(amount: number): string {
  return `kr. ${amount.toLocaleString('da-DK')},-`;
}

export function getRental(slug: string): RentalListing | undefined {
  return rentals.find((r) => r.slug === slug);
}
