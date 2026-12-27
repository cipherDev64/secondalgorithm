// Photography from Unsplash (free licence, https://unsplash.com/license), stored in public/images.
// Source IDs are kept so each photo can be traced back: https://images.unsplash.com/<id>

export type Photo = { src: string; alt: string; source: string };

const photo = (file: string, alt: string, source: string): Photo => ({ src: `/images/${file}.jpg`, alt, source });

export const photos = {
  nsalon: photo("nsalon", "A modern hair salon with black chairs and round mirrors", "photo-1633681926022-84c23e8cb2d6"),
  nsalon2: photo("nsalon-2", "A stylist blow-drying a client’s hair with a round brush", "photo-1580618672591-eb180b1a973f"),
  nsalon3: photo("nsalon-3", "Hands holding up hairbrushes, scissors, and a tinting brush", "photo-1595475884562-073c30d45670"),
  upc: photo("upc", "People working at long shared desks in a bright coworking space", "photo-1527192491265-7e15c55b1ed2"),
  upc2: photo("upc-2", "An open-plan office with rows of desks under exposed ceilings", "photo-1531973576160-7125cd663d86"),
  upc3: photo("upc-3", "A laptop on a long white desk beside tall windows and a plant", "photo-1497215728101-856f4ea42174"),
  upc4: photo("upc-4", "A bright shared office with white desks, black chairs and a potted plant", "photo-1742630394132-cbd951f7d924"),
  upc5: photo("upc-5", "A colourful lounge and open workspace with hanging bulbs and plants", "photo-1600508774634-4e11d34730e2"),
  ail: photo("ail", "A white robotic arm in a clean, minimal laboratory", "photo-1784821856280-401b76b03266"),
  ail2: photo("ail-2", "An illustration of a brain drawn as circuit lines", "photo-1677442135703-1787eea5ce01"),
  ail3: photo("ail-3", "A robotic arm working above a circuit board", "photo-1532186773960-85649e5cb70b"),
  studio: photo("studio", "A designer working at a desk in a plant-filled studio", "photo-1768471125958-78556538fadc"),
  svcWeb: photo("svc-web", "A desk with two screens showing code and design work", "photo-1467232004584-a241de8bcf5d"),
  svcUx: photo("svc-ux", "Hand-drawn website wireframes on a dark blue background", "photo-1600132806370-bf17e65e942f"),
  svcAi: photo("svc-ai", "A close-up of a computer chip marked AI on a circuit board", "photo-1697577418970-95d99b5a55cf"),
  svcBrand: photo("svc-brand", "A hand lettering on tracing paper with a mechanical pencil", "photo-1498075702571-ecb018f3752d"),
  svcAutomation: photo("svc-automation", "Orange robotic arms on an automated production line", "photo-1647427060118-4911c9821b82"),
  svcMarketing: photo("svc-marketing", "A laptop showing an analytics dashboard with charts", "photo-1460925895917-afdab827c52f"),
  svcMaintenance: photo("svc-maintenance", "Server racks with cables in a data centre", "photo-1695668548342-c0c1ad479aee"),
} satisfies Record<string, Photo>;
