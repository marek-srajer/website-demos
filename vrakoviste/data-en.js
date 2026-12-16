// Shared data for the scrapyard shop demos. The company, parts and part numbers are fictional. English version.
// Photos are in ./img/, generated in Figma on 14 Dec 2026.
window.VRAK = {
  firma: {
    nazev: 'Mlýnek 4×4',
    podtitul: 'Suzuki & Subaru scrapyard',
    telefon: '123 456 789',
    email: 'dily@mlynek4x4.cz',
    doba: 'Mon–Fri 8–17, Sat 8–12',
    doprava: [
      { nazev: 'Collection at the scrapyard', cena: 0 },
      { nazev: 'Packeta (up to 15 kg)', cena: 109 },
      { nazev: 'PPL to your address', cena: 189 },
      { nazev: 'Pallet (engine, gearbox, doors)', cena: 990 }
    ]
  },

  // condition: A = like new, B = normal wear, C = working with cosmetic flaws
  stavy: {
    A: 'Excellent – barely used',
    B: 'Good – normal wear for the mileage',
    C: 'Working – cosmetic flaws, fully functional'
  },

  kategorie: ['Engine & accessories', 'Transmission & drivetrain', 'Electrical', 'Lighting', 'Body', 'Brakes & suspension', 'Wheels'],

  znacky: {
    Subaru: ['Impreza', 'Forester', 'Legacy', 'Outback'],
    Suzuki: ['Jimny', 'Grand Vitara', 'Swift', 'SX4', 'Vitara']
  },

  // cars the parts come from; photo only for those being dismantled now
  auta: [
    { id: 'impreza', znacka: 'Subaru', model: 'Impreza', verze: '2.0R estate', rok: 2006, motor: 'EJ20 2.0 petrol, 118 kW', najeto: 182000, barva: 'dark blue', stav: 'Being dismantled now', foto: 'auto-impreza.jpg', prijato: '2026-12-02' },
    { id: 'jimny', znacka: 'Suzuki', model: 'Jimny', verze: '1.3 4×4', rok: 2005, motor: 'M13A 1.3 petrol, 63 kW', najeto: 156000, barva: 'dark green', stav: 'Being dismantled now', foto: 'auto-jimny.jpg', prijato: '2026-12-09' },
    { id: 'forester', znacka: 'Subaru', model: 'Forester', verze: '2.0X', rok: 2010, motor: 'EJ20 2.0 petrol, 110 kW', najeto: 214000, barva: 'silver', stav: 'Being dismantled now', foto: 'auto-forester.jpg', prijato: '2026-11-25' },
    { id: 'legacy', znacka: 'Subaru', model: 'Legacy', verze: '2.0 GT', rok: 2004, motor: 'EJ20 2.0 turbo, 199 kW', najeto: 231000, barva: 'black', stav: 'Dismantled', foto: null, prijato: '2026-10-14' },
    { id: 'swift', znacka: 'Suzuki', model: 'Swift', verze: '1.3', rok: 2008, motor: 'M13A 1.3 petrol, 68 kW', najeto: 139000, barva: 'red', stav: 'Dismantled', foto: null, prijato: '2026-10-30' },
    { id: 'vitara', znacka: 'Suzuki', model: 'Grand Vitara', verze: '1.9 DDiS', rok: 2007, motor: 'F9Q 1.9 diesel, 95 kW', najeto: 248000, barva: 'grey', stav: 'Dismantled', foto: null, prijato: '2026-11-06' },
    { id: 'sx4', znacka: 'Suzuki', model: 'SX4', verze: '1.6 4×4', rok: 2009, motor: 'M16A 1.6 petrol, 79 kW', najeto: 167000, barva: 'white', stav: 'Dismantled', foto: null, prijato: '2026-11-18' }
  ],

  // pasuje: model and years the part fits
  dily: [
    { id: 'd101', nazev: 'EJ20 2.0 boxer engine', kategorie: 'Engine & accessories', znacka: 'Subaru', pasuje: [['Impreza', 2005, 2007], ['Forester', 2005, 2008]], oem: '10100BN420', cena: 24900, stav: 'B', zaruka: 6, auto: 'impreza', skladem: 1, foto: 'motor-boxer.jpg', vaha: 120,
      popis: 'Complete engine, without gearbox accessories. Compression measured before removal: all cylinders 11–12 bar. It started and ran without knocking.' },
    { id: 'd102', nazev: 'Turbocharger', kategorie: 'Engine & accessories', znacka: 'Subaru', pasuje: [['Legacy', 2003, 2006], ['Forester', 2004, 2008]], oem: '14411AA710', cena: 8900, stav: 'B', zaruka: 3, auto: 'legacy', skladem: 1, foto: 'turbo.jpg', vaha: 7,
      popis: 'Shaft with no axial play, blades undamaged. No oil leaks. We recommend fitting it with a new gasket.' },
    { id: 'd103', nazev: 'Alternator 80 A', kategorie: 'Electrical', znacka: 'Suzuki', pasuje: [['Swift', 2005, 2010], ['SX4', 2006, 2013]], oem: '31400-62J00', cena: 1890, stav: 'A', zaruka: 6, auto: 'swift', skladem: 2, foto: 'alternator.jpg', vaha: 5,
      popis: 'Tested on a test bench: charging at 14.2 V under load. Pulley has no play.' },
    { id: 'd104', nazev: 'Starter motor 1.2 kW', kategorie: 'Electrical', znacka: 'Suzuki', pasuje: [['SX4', 2006, 2013], ['Swift', 2005, 2010]], oem: '31100-80JA0', cena: 1490, stav: 'B', zaruka: 6, auto: 'sx4', skladem: 1, foto: 'starter.jpg', vaha: 4,
      popis: 'Tested on the bench, turns reliably. Pinion teeth show no wear.' },
    { id: 'd105', nazev: 'Manual 5-speed gearbox with transfer case', kategorie: 'Transmission & drivetrain', znacka: 'Suzuki', pasuje: [['Grand Vitara', 2005, 2012]], oem: '24000-65JA0', cena: 18900, stav: 'B', zaruka: 6, auto: 'vitara', skladem: 1, foto: 'prevodovka.jpg', vaha: 68,
      popis: 'Shifted through all gears without grinding, low range works. Oil drained, openings plugged against dirt.' },
    { id: 'd106', nazev: 'Headlight, front right', kategorie: 'Lighting', znacka: 'Subaru', pasuje: [['Forester', 2008, 2012]], oem: '84001SC031', cena: 3490, stav: 'A', zaruka: 3, auto: 'forester', skladem: 1, foto: 'svetlomet.jpg', vaha: 4,
      popis: 'Lens has no cracks, only slight clouding. All mounts intact. Bulbs not included.' },
    { id: 'd107', nazev: 'Tail light, right', kategorie: 'Lighting', znacka: 'Subaru', pasuje: [['Forester', 2008, 2012]], oem: '84201SC030', cena: 1290, stav: 'B', zaruka: 3, auto: 'forester', skladem: 1, foto: 'svitilna.jpg', vaha: 2,
      popis: 'Light scratches on the cover, watertight. Bulb holders intact.' },
    { id: 'd108', nazev: 'Door, front left, green', kategorie: 'Body', znacka: 'Suzuki', pasuje: [['Jimny', 1998, 2018]], oem: '68002-81A20', cena: 4900, stav: 'C', zaruka: 1, auto: 'jimny', skladem: 1, foto: 'dvere.jpg', vaha: 22,
      popis: 'Complete with window, mirror and lock. Small scratch under the handle, no rust on the lower edge.' },
    { id: 'd109', nazev: 'Brake caliper, front left', kategorie: 'Brakes & suspension', znacka: 'Subaru', pasuje: [['Impreza', 2005, 2007], ['Forester', 2003, 2008]], oem: '26292FE000', cena: 990, stav: 'C', zaruka: 3, auto: 'impreza', skladem: 2, foto: 'trmen.jpg', vaha: 4,
      popis: 'Piston moves freely, dust boot intact. Surface rust, works fine.' },
    { id: 'd110', nazev: 'Alloy wheel 17" 5×100', kategorie: 'Wheels', znacka: 'Subaru', pasuje: [['Forester', 2008, 2012], ['Impreza', 2005, 2011], ['Outback', 2004, 2009]], oem: '28111SC010', cena: 1890, stav: 'B', zaruka: 1, auto: 'forester', skladem: 4, foto: 'disk.jpg', vaha: 9,
      popis: 'Price per piece, a set of four in stock. Straight, no cracks, one wheel has a small scuff on the rim edge. Tyre not included.' }
  ]
};
