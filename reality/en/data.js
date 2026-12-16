/* en: listing data and interface strings. Window global REALITY. */
window.REALITY = {
 "lang": "en",
 "T": {
  "code": "en",
  "brand": "Reality Kořínek",
  "sep": ",",
  "pre": "CZK ",
  "post": "",
  "perMonth": " per month",
  "langLabel": "Language",
  "skip": "Skip to content",
  "menu": "Menu",
  "menuClose": "Close menu",
  "navLabel": "Main navigation",
  "nav": {
   "offers": "Properties",
   "sell": "Sell with us",
   "about": "About us",
   "contact": "Contact"
  },
  "kindAll": "All types",
  "dealAll": "Sale and rent",
  "anyPrice": "No limit",
  "anyLayout": "Any",
  "kinds": {
   "dum": "House",
   "byt": "Flat",
   "chalupa": "Cottage",
   "pozemek": "Plot"
  },
  "deals": {
   "prodej": "For sale",
   "pronajem": "To rent"
  },
  "sorts": {
   "nejnovejsi": "Newest",
   "nejlevnejsi": "Cheapest",
   "nejdrazsi": "Most expensive",
   "nejvetsi": "Largest"
  },
  "upTo": (m) => 'up to ' + m,
  "count": (n) => n === 1 ? '1 listing' : n + ' listings',
  "date": (iso) => { const [y, m, d] = iso.split('-'); return `${+d} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]} ${y}`; },
  "added": "Added",
  "plotWord": "plot",
  "noPenb": "An energy performance certificate is not issued for a plot of land.",
  "detail": {
   "back": "Back to properties",
   "price": "Price",
   "params": "Details",
   "area": "Floor area",
   "plot": "Plot",
   "layout": "Layout",
   "floor": "Floor",
   "cond": "Condition",
   "own": "Ownership",
   "added": "Added",
   "penb": "Energy performance (PENB)",
   "penbLabel": (c) => 'PENB, class ' + c,
   "likes": "What we like",
   "watch": "What to think about",
   "desc": "Description",
   "gallery": "Photos of the property",
   "prev": "Previous photo",
   "next": "Next photo",
   "thumb": (i, n) => `Photo ${i} of ${n}`,
   "of": (i, n) => `${i} of ${n}`,
   "notFoundTitle": "We could not find this listing",
   "notFoundText": "The link may be old, or the property may already be sold. Have a look at the current listings.",
   "notFoundLink": "View the properties",
   "agent": "Your agent",
   "viewing": "Arrange a viewing",
   "viewingLead": "Tell us when suits you. We will reply by the end of the next working day.",
   "rentTitle": "Monthly costs",
   "rent": "Rent",
   "extra": "Advances",
   "extraVar": "Advances",
   "total": "Total per month",
   "totalFrom": (m) => 'from ' + m + ' plus advances',
   "rentNote": "Advances are settled against actual consumption."
  },
  "mort": {
   "title": "Mortgage estimate",
   "lead": "The price is filled in; adjust the other values.",
   "price": "Property price (CZK)",
   "down": "Own funds (%)",
   "rate": "Interest rate (% per year)",
   "years": "Term (years)",
   "monthly": "Monthly payment",
   "loan": "Loan amount",
   "downAmt": "Own funds",
   "note": "Indicative only. The figure is an annuity payment without fees or insurance; the bank gives the real offer.",
   "invalid": "Please check the values you entered."
  },
  "est": {
   "range": (a, b) => `${a} to ${b}`,
   "note": "An indicative range based on size, condition and location. The real price is set by a viewing and the market.",
   "result": "Price estimate"
  },
  "err": {
   "required": "Please fill in this field.",
   "email": "Enter an email in the form name@domain.com.",
   "phone": "Enter a phone number, for example 777 123 456.",
   "number": "Enter a positive number.",
   "errPrefix": "Error: "
  },
  "thanks": (n) => `Thank you, ${n}. This is a demo form: nothing was sent or saved, so nobody will contact you.`,
  "people": {
   "jana": {
    "name": "Jana Kořínková",
    "ini": "JK"
   },
   "petr": {
    "name": "Petr Kořínek",
    "ini": "PK"
   }
  },
  "phone": "777 123 456",
  "phoneHref": "+420777123456",
  "email": "info@reality-korinek.cz",
  "noscript": "The listings load with a script. Please turn on JavaScript, or call us on 777 123 456.",
  "pageTitles": {
   "index": "Reality Kořínek, a family estate agency",
   "nabidka": "Properties",
   "nemovitost": "Property",
   "prodat": "Sell your property",
   "o-nas": "About us",
   "kontakt": "Contact"
  },
  "form": {
   "name": "Name",
   "email": "Email",
   "phone": "Phone",
   "message": "Message",
   "place": "Property address",
   "time": "Preferred time",
   "req": "(required)",
   "send": "Send",
   "demo": "Demo form: nothing is sent or saved."
  },
  "saleLimits": [
   3000000,
   5000000,
   7000000,
   10000000
  ],
  "rentLimits": [
   15000,
   20000,
   30000,
   40000
  ]
 },
 "ALT": {
  "vila": "A family house from 1934 with a front garden",
  "obyvak": "A bright living room with a wooden floor",
  "kuchyne": "A kitchen with a window onto the garden",
  "bungalov": "A new-build bungalow with a terrace",
  "panelak": "An insulated panel block on the estate",
  "chalupa": "A stone cottage with an attic",
  "loznice": "A bedroom with a window onto the courtyard",
  "pozemek": "A level building plot near the school"
 },
 "LISTINGS": [
  {
   "id": "vila-lipova",
   "type": "dum",
   "deal": "prodej",
   "price": 8950000,
   "area": 168,
   "plot": 640,
   "layout": "5+1",
   "penb": "D",
   "added": "2026-12-14",
   "photos": [
    "vila",
    "kuchyne"
   ],
   "agent": "jana",
   "title": "5+1 family house with garden, Lipová street",
   "place": "Lipnice, Lipová street",
   "floor": "2 above-ground floors and a cellar",
   "cond": "Good, new kitchen, original bathroom",
   "own": "Private",
   "likes": [
    "Garden with fruit trees on a 640 m² plot",
    "High ceilings and original wooden floors in the living rooms",
    "New kitchen with a window onto the garden",
    "Quiet street, ten minutes on foot to the centre"
   ],
   "watch": [
    "The cellar is damp and will not dry out without drainage",
    "The bathroom and water pipes are original",
    "The gas boiler is more than fifteen years old"
   ],
   "desc": "The house dates from 1934 and stands on a 640 m² plot in a quiet street. The ground floor has a living room with the new kitchen and a study; upstairs there are four rooms and a bathroom. It is well kept, but you can see its age: the roof is fine, the pipework and the bathroom are not. If you want a house with character and do not mind doing repairs in stages, this is a decent foundation."
  },
  {
   "id": "byt-husova",
   "type": "byt",
   "deal": "prodej",
   "price": 6490000,
   "area": 92,
   "plot": null,
   "layout": "3+1",
   "penb": "E",
   "added": "2026-12-10",
   "photos": [
    "obyvak",
    "loznice"
   ],
   "agent": "petr",
   "title": "3+1 flat in an apartment building, 3rd floor, no lift",
   "place": "Lipnice, Husova street",
   "floor": "3rd floor, no lift",
   "cond": "Good, partly renovated",
   "own": "Private",
   "likes": [
    "Bright flat with windows on two sides",
    "High ceilings in a brick building",
    "Five minutes on foot to the centre and the station",
    "Storage room in its own cellar"
   ],
   "watch": [
    "Third floor without a lift: shopping and prams are carried up the stairs",
    "The windows face the street and you can hear traffic on weekdays",
    "The building needs a new facade; the owners have not yet decided on it"
   ],
   "desc": "A three-bedroom flat in a brick apartment building in the middle of town. The kitchen and bathroom were redone some years ago and the rooms have their original floors in good condition. The flat is bright and quiet on the courtyard side; the bedroom and the study face the street. The stairs are the one thing to weigh up before you visit."
  },
  {
   "id": "bungalov-hajek",
   "type": "dum",
   "deal": "prodej",
   "price": 9800000,
   "area": 118,
   "plot": 820,
   "layout": "4+kk",
   "penb": "B",
   "added": "2026-12-15",
   "photos": [
    "bungalov"
   ],
   "agent": "jana",
   "title": "New-build 4+kk bungalow, Na Hájku",
   "place": "Lipnice, Na Hájku",
   "floor": "1 above-ground floor",
   "cond": "New build completed in 2026",
   "own": "Private",
   "likes": [
    "Everything on one level, no stairs",
    "Heat pump and underfloor heating",
    "South-facing terrace",
    "820 m² plot with a freshly sown lawn"
   ],
   "watch": [
    "The garden is only lawn so far, with no fence and no trees",
    "Two more houses are going up next door, so expect a building site for a while",
    "It is twenty minutes on foot to the centre"
   ],
   "desc": "A single-storey house with a living room open to the kitchen, three bedrooms and two bathrooms. It was finished this year and has its occupancy approval. The windows are triple-glazed and heating is by heat pump. The new owner will lay out the garden to their own taste."
  },
  {
   "id": "byt-sidliste",
   "type": "byt",
   "deal": "prodej",
   "price": 3990000,
   "area": 58,
   "plot": null,
   "layout": "2+1",
   "penb": "C",
   "added": "2026-12-08",
   "photos": [
    "panelak",
    "loznice"
   ],
   "agent": "petr",
   "title": "2+1 flat in an insulated panel block, 5th floor with lift",
   "place": "Lipnice, Pod Lipami estate",
   "floor": "5th floor with lift",
   "cond": "Original bathroom core, new windows",
   "own": "Private",
   "likes": [
    "The block is insulated, with new windows and a lift",
    "Loggia with a view over the fields",
    "School and shop within five minutes on foot",
    "A practical layout with no walk-through rooms"
   ],
   "watch": [
    "The bathroom and toilet are the original laminate core",
    "More panel blocks stand around it and there are a lot of people about",
    "Parking is on the estate, with no reserved space"
   ],
   "desc": "A two-bedroom flat in an insulated panel tower block. It is a plain flat that is worth its price: the layout works, the building is in order, the bathroom core is waiting for a renovation. From the loggia you can see across the fields to the forest."
  },
  {
   "id": "chalupa-podhuri",
   "type": "chalupa",
   "deal": "prodej",
   "price": 2750000,
   "area": 96,
   "plot": 1450,
   "layout": null,
   "penb": "G",
   "added": "2026-12-05",
   "photos": [
    "chalupa"
   ],
   "agent": "petr",
   "title": "Cottage to renovate, stone and timber, 1,450 m² plot",
   "place": "Lipnice, Podhůří district",
   "floor": "Ground floor and attic",
   "cond": "Needs full renovation",
   "own": "Private",
   "likes": [
    "Stone walls and a beamed ceiling worth keeping",
    "1,450 m² plot with an old orchard",
    "A well on the plot",
    "Quiet end of the village, with woodland behind the fence"
   ],
   "watch": [
    "The roof leaks and a structural engineer should check the beams",
    "Wiring is old, water comes only from the well and drainage is a septic tank",
    "The road to the house is not maintained in winter"
   ],
   "desc": "An old cottage of stone and timber with an attic room. Outside the window are an old orchard and woodland. We are not offering a house you can move into, but an honest foundation for someone with time, money for repairs and a taste for doing things slowly. We recommend viewing it with a builder or structural engineer."
  },
  {
   "id": "pozemek-nad-skolou",
   "type": "pozemek",
   "deal": "prodej",
   "price": 2240000,
   "area": null,
   "plot": 1120,
   "layout": null,
   "penb": null,
   "added": "2026-12-03",
   "photos": [
    "pozemek"
   ],
   "agent": "jana",
   "title": "Building plot of 1,120 m², utilities at the boundary",
   "place": "Lipnice, Nad školou",
   "floor": null,
   "cond": "Level building plot",
   "own": "Private",
   "likes": [
    "Level plot facing south-west",
    "Water, sewage, electricity and gas at the boundary",
    "Access from a tarmac street",
    "School and nursery right next door"
   ],
   "watch": [
    "You can hear the school playground during the day",
    "The zoning plan allows a house of no more than two floors",
    "The connections must be paid for and arranged separately"
   ],
   "desc": "A level plot on a street where the utilities are already in place. You can build a family house of up to two floors. It suits a family that wants to be near the school and dislikes commuting. The noise from the playground comes with that."
  },
  {
   "id": "najem-2kk",
   "type": "byt",
   "deal": "pronajem",
   "price": 18500,
   "extra": 3200,
   "area": 54,
   "plot": null,
   "layout": "2+kk",
   "penb": "C",
   "added": "2026-12-12",
   "photos": [
    "obyvak",
    "loznice"
   ],
   "agent": "jana",
   "title": "2+kk flat to rent, 54 m², furnished",
   "place": "Lipnice, Zahradní street",
   "floor": "2nd floor with lift",
   "cond": "Renovated, furnished",
   "own": "Private, let by the owner",
   "likes": [
    "Fully furnished, just move in",
    "Fitted kitchen with appliances",
    "Bus stop in front of the building",
    "Pets by arrangement"
   ],
   "watch": [
    "The flat has no balcony",
    "The CZK 3,200 monthly advance for utilities is settled against actual use",
    "Parking is on the street"
   ],
   "desc": "A small flat after renovation, furnished and equipped. It suits one or two people. The owner prefers tenants who will stay for longer.",
   "extraNote": "advance for services and utilities"
  },
  {
   "id": "najem-dum",
   "type": "dum",
   "deal": "pronajem",
   "price": 32000,
   "extra": null,
   "area": 140,
   "plot": 520,
   "layout": "4+1",
   "penb": "D",
   "added": "2026-12-13",
   "photos": [
    "kuchyne",
    "vila"
   ],
   "agent": "petr",
   "title": "4+1 family house to rent with garden, 140 m²",
   "place": "Lipnice, Za Potokem",
   "floor": "2 above-ground floors",
   "cond": "Good",
   "own": "Private, let by the owner",
   "likes": [
    "Garden with a terrace",
    "Garage for one car",
    "Three bedrooms",
    "Quiet cul-de-sac"
   ],
   "watch": [
    "Gas heating, so expect higher advances in winter",
    "Mowing the garden and clearing snow are the tenant's job",
    "The school is two kilometres away"
   ],
   "desc": "A family house with a living room, a dining room and three bedrooms. It is well kept. It suits a family that wants a garden and does not want to buy. Advances are paid according to consumption.",
   "extraNote": "advances according to consumption"
  }
 ]
};
