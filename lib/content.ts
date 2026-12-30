// Content supplied by the client (brochure, flyer and WhatsApp updates, Dec 2026).

/** Products made from Green Grass (Bajwa-6 Super Napier). */
export const GRASS_PRODUCTS = [
  { title: "Green Grass for Animal Feeding", text: "Fresh, high-yield Bajwa-6 Super Napier as daily green fodder for dairy cattle, Gir cows and gaushalas." },
  { title: "Silage Grass for Animal Feeding", text: "Fermented Napier silage that stores well and keeps fodder supply steady through the dry season." },
  { title: "Solid Animal Fodder (Pashu Aahar)", text: "Napier-based fodder pellets and pashu aahar inputs with a nutrient profile suited to ruminants." },
  { title: "Bio Fuel for Boilers", text: "Biomass / bio pellets made from Napier as a clean-burning fuel for industrial and process boilers." },
  { title: "Bio-CBG for Fuel Pumps", text: "Compressed Bio Gas from Napier feedstock, purified for vehicle fuel pumps and industrial use." },
];

/** Global Bio-Mass Products list from the brochure. */
export const BIOMASS_PRODUCTS = [
  "Animal food",
  "Animal silage food",
  "Animal fodder pellets",
  "Bio pellets for boilers",
  "Electricity generation projects",
  "100% soluble advanced organic liquid fertiliser",
  "Advanced biogas and CBG (compressed biogas) plants",
  "Carbon credits",
  "Paper, leather and other essential accessories manufacturing",
];

/** 3 TPD Bio-CBG plant — cost breakdown shared by the client (29 Dec 2026). */
export const CBG_COSTS = [
  { item: "Plant & machinery", value: "₹12 Cr" },
  { item: "Grass farming", value: "Company scope" },
  { item: "Farming equipment, labour, drip, harvester, tractor and all farming costs", value: "₹1 Cr" },
  { item: "GST and all certifications", value: "₹1 Cr" },
  { item: "Civil construction", value: "₹1.5 Cr" },
  { item: "Other expenses", value: "₹50 Lakh" },
];
export const CBG_TOTAL = "₹16 Cr";
export const CBG_FACTS = [
  { k: "Plant capacity", v: "3 TPD", note: "tonnes of CBG per day" },
  { k: "Farming land", v: "45 acres", note: "for Napier feedstock" },
  { k: "N.A. land for plant", v: "3 acres", note: "plant & machinery" },
  { k: "ROI without subsidy", v: "3 years", note: "" },
  { k: "ROI with subsidies", v: "2 years", note: "with all government subsidies" },
  { k: "Time to production", v: "5 months", note: "from advance payment" },
];

/** Heat-pump food dehydrator models (brochure, technical specifications). */
export const HEAT_PUMP_MODELS = {
  head: ["Model", "Fresh product (kg)", "Power supply", "Connected (kW)", "Running (kW)", "Heating (kW)", "Cooling (kW)", "Dehumid. (L/h)", "Trays", "Tray area (m²)", "Chamber (°C)", "Dimensions (mm)"],
  rows: [
    ["HPD0020", "20–60", "1 ph, 230 V", "1.5", "1", "3.4", "2.4", "1.9", "16", "2.8", "30–60", "2100 × 810 × 1000"],
    ["HPD0050", "50–100", "1 ph 230 V / 3 ph 415 V", "3", "2", "6", "4.5", "6", "20", "10", "30–75", "3120 × 1400 × 1425"],
    ["HPD0100", "80–100", "1 ph 230 V / 3 ph 415 V", "4.5", "3", "8.5", "6.5", "10", "40", "20", "30–80", "3120 × 1450 × 1800"],
    ["HPD0200", "200–250", "3 ph, 415 V", "8.5", "6", "15", "11", "15", "64", "32", "30–80", "5250 × 2320 × 1660"],
    ["HPD0300", "300–400", "3 ph, 415 V", "10", "6", "21.5", "17.5", "27", "96", "48", "30–80", "5100 × 2350 × 2200"],
    ["HPD0400", "400–450", "3 ph, 415 V", "11", "6.5", "22", "18", "28", "128", "60", "30–80", "6170 × 2340 × 2200"],
    ["HPD0500", "500–700", "3 ph, 415 V", "14", "9", "29", "23.5", "37", "192", "96", "30–80", "9700 × 2320 × 2200"],
    ["HPD0700", "700–900", "3 ph, 415 V", "21", "15", "45", "37.5", "60", "256", "128", "30–80", "8000 × 3240 × 2220"],
    ["HPD1000", "1000–1200", "3 ph, 415 V", "26", "17", "58", "47", "74", "320", "160", "30–80", "11830 × 3230 × 2220"],
    ["HPD1500", "1500–1700", "3 ph, 415 V", "42", "30", "90", "75", "100", "504", "241", "30–80", "11830 × 3600 × 2220"],
    ["HPD2000", "2000–2500", "3 ph, 415 V", "47", "32", "103", "85", "120", "648", "324", "30–80", "14500 × 4750 × 2220"],
  ],
};

/** Vacuum freeze dryer models (brochure, technical parameters). */
export const FREEZE_DRYER_MODELS = {
  head: ["Model", "Input per batch", "Per day", "Tray area (m²)", "Installed power", "Cold trap (°C)", "Ice capacity (kg/batch)", "Compressor"],
  rows: [
    ["IFD021", "5–7 kg", "21 kg", "1.2", "10 kW max, < 3.5 kW running", "−35 to −45", "12", "Reciprocating cascade"],
    ["IFD060", "20–40 kg", "60 kg", "3.6", "18 kW max, < 10 kW running", "−50 to −75", "30", "Two-stage semi-hermetic"],
    ["IFD085", "28–56 kg", "85 kg", "5.6", "20 kW max, < 15 kW running", "−50 to −75", "40", "Two-stage semi-hermetic"],
    ["IFD120", "40–75 kg", "—", "7", "35 kW max, < 20 kW running", "−50 to −75", "75", "Two-stage semi-hermetic"],
    ["IFD180", "60–110 kg", "180 kg", "11", "50 kW*", "−50 to −75", "110", "Two-stage semi-hermetic"],
    ["IFD350", "116–210 kg", "350 kg", "21", "75 kW*", "−50 to −75", "210", "Two-stage semi-hermetic"],
    ["IFD400", "133–280 kg", "400 kg", "28", "80 kW*", "−50 to −75", "280", "Two-stage semi-hermetic"],
    ["IFD500", "166–310 kg", "500 kg", "31", "95 kW*", "−40 to −50", "310", "Semi-hermetic screw with VFD"],
    ["IFD700", "232–400 kg", "700 kg", "40", "100 kW*", "−40 to −50", "400", "Semi-hermetic screw with VFD"],
    ["IFD1100", "365–650 kg", "1,100 kg", "65", "150 kW*", "−40 to −50", "650", "Semi-hermetic screw with VFD"],
    ["IFD1500", "500–930 kg", "1,500 kg", "93", "185 kW*", "−40 to −50", "930", "Semi-hermetic screw with VFD"],
    ["IFD2100", "700–1,320 kg", "2,100 kg", "132", "260 kW*", "−40 to −50", "1,350", "Semi-hermetic screw with VFD"],
    ["IFD3000", "1,000–2,100 kg", "3,000 kg", "208", "400 kW*", "−40 to −50", "2,100", "Semi-hermetic screw with VFD"],
  ],
  note: "Shelf working temperature up to 90 °C (80 °C on IFD021). Working pressure up to 0.2 mbar. Shell SS304 (SS304/MS on IFD350 and above); trays SS304/SS316. *Actual running power is about 60% of installed power.",
};

/** Five signature health powders (5D nutrition). */
export const HEALTH_POWDERS = [
  { title: "Mix Green Leaves Vegetable Powder", text: "A blend of dried green leafy vegetables rich in vitamins, minerals and antioxidants. Add it to smoothies, soups and sauces." },
  { title: "Mix Vegetables Powder", text: "A convenient way to add more vegetables to everyday food, from stews and curries to baked goods." },
  { title: "Fruits Powder", text: "Dried fruits in a concentrated, tangy-sweet powder with fibre and antioxidants. Mixes easily into yoghurt, oatmeal and smoothies." },
  { title: "Sweet and Fruits Powder", text: "Fruit nutrition that satisfies sweet cravings, used as a natural sweetener in beverages, desserts and breakfast cereals." },
  { title: "Kandmul Powder", text: "Root vegetables and tubers, high in fibre and essential nutrients, adding depth and nutrition to soups, gravies and doughs." },
];

/** Freeze-dried product examples shown in the brochure. */
export const FREEZE_DRIED_EXAMPLES = [
  "Banana", "Mango", "Pineapple", "Jamun", "Dragon fruit", "Kiwi", "Strawberry", "Green peas", "Sweet corn",
  "Tomato", "Lemon", "Okra", "Egg yolk", "Shrimps", "Milk", "Cheese", "Paneer", "Biryani", "Poha", "Soup",
];

/** EBC (Effective Bio Composting) unit — smallest model, from the brochure and CSR deck. */
export const EBC_SPECS = [
  ["Gas production", "2.5 m³/day (cooking gas for about 5 people)"],
  ["LPG equivalent", "≈ 1.25 kg per day"],
  ["Liquid organic fertiliser (LFOM)", "≈ 312 litres/day (enough for 5+ acres)"],
  ["Input", "≈ 50 kg gobar per day (about 5 cattle)"],
  ["Plant capacity", "2,500 litres"],
  ["Build", "HDPE membrane digester, UPVC fittings, pressure valves and H₂S filter"],
];
