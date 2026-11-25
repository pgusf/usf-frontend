/* United States Foundries (USF) Product & Tooling Catalogue.
   Precast Engineering Group (PEG) & United States Foundries verified items. */

export const categories = [
  {
    slug: "manholes",
    name: "Manholes & Risers",
    art: "manhole",
    img: "/molds/c6.png",
    blurb: "Base sections, risers, eccentric cones and AASHTO M306 lids for storm, sanitary and utility access.",
    joint: "Tongue-and-groove, butyl sealant",
    desc: "Reinforced precast sections cast in USF heavy steel forms for consistent wall thickness, tight joints and rapid installation.",
    plantCount: 14
  },
  {
    slug: "box-culverts",
    name: "Box Culverts",
    art: "culvert",
    img: "/molds/c11.png",
    blurb: "Single-cell and multi-cell monolithic units for DOT drainage, highway and railway crossings.",
    joint: "Keyed joint with external wrap",
    desc: "AASHTO HS-25 four-sided precast box sections manufactured in heavy-duty USF adjustable culvert formworks.",
    run: true,
    plantCount: 18
  },
  {
    slug: "vaults",
    name: "Utility Vaults",
    art: "vault",
    img: "/molds/c1.png",
    blurb: "Telecom, electric power splice, and water vaults with collapsible cores and traffic-rated lids.",
    joint: "Keyway with cold-applied mastic sealant",
    desc: "USF engineered utility chambers with knockouts, pulling irons, and AASHTO HS-25 certified covers.",
    plantCount: 22
  },
  {
    slug: "stormwater",
    name: "Stormwater Chambers",
    art: "galley",
    img: "/molds/t1.png",
    blurb: "Leaching galleys, linear slotted trenches and detention vault sections for subsurface runoff.",
    joint: "Interlocking butt joint",
    desc: "Arched leaching galleys and detention sections that store and infiltrate high-velocity stormwater under heavy wheel loads.",
    run: true,
    plantCount: 16
  },
  {
    slug: "structural",
    name: "Structural Systems",
    art: "tee",
    img: "/molds/t4.png",
    blurb: "Prestressed double tees, hollowcore planks, U-channels and architectural wall panels.",
    joint: "Cast-in connection plates",
    desc: "Long-span precast floor and wall assemblies for parking garages, commercial structures, and DOT bridges.",
    run: true,
    plantCount: 12
  },
  {
    slug: "molds",
    name: "Molds & Forms",
    art: "mold",
    img: "/molds/c2.png",
    blurb: "High-cycle heavy-gauge steel production formworks, collapsible cores and custom foundry dies.",
    joint: "Cam-lock wedge closure",
    desc: "USF certified steel molds with hydraulic and crane-pick collapsible stripping for 1,500+ repeat pours.",
    plantCount: 25
  },
  {
    slug: "equipment",
    name: "Plant Equipment",
    art: "silo",
    img: "/molds/c8.png",
    blurb: "Silos, planetary batch mixers, bridge cranes, and automatic casting machine tooling.",
    joint: "AASHTO / OSHA certified",
    desc: "Inspected plant equipment, batching machines, and foundry casting dies for commercial precast facilities.",
    plantCount: 10
  }
];

const P = (cat, id, brand, name, price, unit, size, img, o) => ({
  cat,
  id,
  brand,
  name,
  price,
  unit,
  size,
  img,
  ...o
});

const C = (o) => ({
  load: "AASHTO HS-25",
  psi: 5000,
  wall: 5,
  stock: "In stock",
  lead: "3-5 days",
  plant: "USF Central Foundry, OH",
  ...o
});

export const products = [
  // MANHOLES & RISERS
  P("manholes", "usf-mh-48", "USF Foundry Castings", "48\" Precast Manhole Base, Riser and Cone Set", 1840, "set", "48\" ID", "/molds/c6.png", C({ std: "ASTM C478", L: 48, W: 48, H: 96, weight: 9800 })),
  P("manholes", "usf-mh-60", "USF Heavy Precast", "60\" Precast Manhole Riser Section - 4 ft Height", 690, "ea", "60\" ID", "/molds/c7.png", C({ std: "ASTM C478", L: 60, W: 60, H: 48, wall: 6, weight: 4100, plant: "USF Eastern Foundry, PA" })),
  P("manholes", "usf-mh-72", "USF Precision Forms", "72\" Eccentric Cone Section with Heavy Traffic Ring", 1120, "ea", "72\" ID", "/molds/c8.png", C({ std: "ASTM C478", L: 72, W: 72, H: 36, wall: 7, weight: 3600, stock: "Made to order", lead: "2 weeks", plant: "USF Midwest Foundry, OH" })),

  // BOX CULVERTS
  P("box-culverts", "usf-bc-6x4", "USF Infrastructure", "6 ft x 4 ft Box Culvert - 8 ft Monolithic Section", 3280, "ea", "6 x 4 ft", "/molds/c11.png", C({ std: "ASTM C1577", L: 96, W: 84, H: 60, wall: 8, weight: 14200, stock: "In stock", lead: "3-5 days" })),
  P("box-culverts", "usf-bc-8x6", "USF Heavy Precast", "8 ft x 6 ft Heavy Highway Box Culvert", 5460, "ea", "8 x 6 ft", "/molds/c12.png", C({ std: "ASTM C1577", L: 96, W: 108, H: 84, wall: 9, weight: 22400, stock: "Made to order", lead: "1-2 weeks" })),
  P("box-culverts", "usf-bc-10x5", "USF Infrastructure", "10 ft x 5 ft Low-Profile Highway Culvert Section", 6180, "ea", "10 x 5 ft", "/molds/c10.png", C({ std: "ASTM C1577", L: 96, W: 132, H: 70, wall: 9, weight: 26800, stock: "Made to order", lead: "2 weeks", plant: "USF Northeast, NY" })),

  // UTILITY VAULTS
  P("vaults", "usf-uv-3x3", "USF Foundry Castings", "3 ft x 3 ft Utility Vault with AASHTO HS-25 Lid", 1290, "ea", "3 x 3 ft", "/molds/c1.png", C({ load: "AASHTO HS-25", std: "ASTM C858", L: 36, W: 36, H: 36, wall: 4, weight: 2400 })),
  P("vaults", "usf-uv-4x6", "USF Modular Systems", "4 ft x 6 ft Power Splice Chamber with Pulling Irons", 2150, "ea", "4 x 6 ft", "/molds/c2.png", C({ load: "AASHTO HS-25", std: "ASTM C858", L: 72, W: 48, H: 60, weight: 7400, lead: "5-7 days", plant: "USF Midwest, OH" })),
  P("vaults", "usf-uv-6x8", "USF Heavy Precast", "6 ft x 8 ft Heavy Traffic Underground Vault Chamber", 3480, "ea", "6 x 8 ft", "/molds/c3.png", C({ load: "AASHTO HS-25", std: "ASTM C858", L: 96, W: 72, H: 72, wall: 6, weight: 12600, stock: "In stock", lead: "3-5 days" })),

  // STORMWATER & TRENCH
  P("stormwater", "usf-sw-g3", "USF Storm Solutions", "3 ft Sloped Linear Trench System - 8 ft Run", 880, "ea", "3 ft", "/molds/t1.png", C({ load: "AASHTO HS-25", std: "ASTM C913", L: 96, W: 48, H: 42, wall: 4, weight: 3900 })),
  P("stormwater", "usf-sw-g4", "USF Storm Solutions", "4 ft Heavy Leaching Galley with Interlocking Joints", 1240, "ea", "4 ft", "/molds/t2.png", C({ load: "AASHTO HS-25", std: "ASTM C913", L: 96, W: 60, H: 54, wall: 5, weight: 6100, plant: "USF East Coast, NY" })),
  P("stormwater", "usf-sw-dv", "USF Infrastructure", "Monolithic Detention Vault Section - 10 ft x 8 ft", 4750, "ea", "10 x 8 ft", "/molds/t3.png", C({ std: "ASTM C913", L: 96, W: 120, H: 96, wall: 8, weight: 31000, stock: "Made to order", lead: "2 weeks" })),

  // STRUCTURAL SYSTEMS
  P("structural", "usf-st-dt", "USF Heavy Precast", "Prestressed Double Tee Formwork Assembly - 10 ft x 60 ft", 9400, "ea", "10 ft x 32 in", "/molds/t4.png", C({ load: "DOT Project Spec", std: "PCI MNL-116", art: "tee", L: 720, W: 120, H: 32, wall: 2, weight: 48000, psi: 6000, stock: "Made to order", lead: "3-4 weeks" })),
  P("structural", "usf-st-hc", "USF Precision Forms", "Continuous U-Channel Structural Form - 8 in x 30 ft", 1380, "ea", "8 in x 4 ft", "/molds/t5.png", C({ load: "DOT Project Spec", std: "PCI MNL-116", art: "hollow", L: 360, W: 48, H: 8, wall: 2, weight: 11200, psi: 6000, lead: "2-3 weeks", plant: "USF Pittsburgh, PA" })),
  P("structural", "usf-st-wp", "USF Modular Systems", "Heavy Insulated Precast Wall Formwork - 10 ft x 30 ft", 5200, "ea", "10 ft x 30 ft", "/molds/t6.png", C({ load: "DOT Project Spec", std: "PCI MNL-116", art: "hollow", L: 360, W: 120, H: 8, wall: 3, weight: 28000, psi: 6000, stock: "Made to order", lead: "3 weeks" })),

  // MOLDS & TOOLING
  P("molds", "usf-mo-g3", "USF Tooling", "3 ft Sloped Trench Steel Formwork - 1,250 Cycle Rating", 18500, "ea", "3 ft trench", "/molds/c4.png", { L: 108, W: 54, H: 48, wall: 0.375, weight: 5200, makes: "3 ft trench systems", cycles: "1,250 pours", cond: "Certified Refurbished", stock: "In stock", lead: "Ships in 3 days", plant: "USF Tooling Div, OH", load: "n/a", std: "Inspected" }),
  P("molds", "usf-mo-mh", "USF Tooling", "48\" Manhole Riser Form with Cam-Lock Alignment", 24900, "ea", "48\" ID", "/molds/c5.png", { L: 60, W: 60, H: 54, wall: 0.5, weight: 6800, makes: "48\" riser sections", cycles: "820 pours", cond: "Excellent Condition", stock: "In stock", lead: "Ships in 3 days", plant: "USF Tooling Div, OH", load: "n/a", std: "Inspected" }),
  P("molds", "usf-mo-bc", "USF Tooling", "Adjustable Box Culvert Steel Form - 6 to 10 ft Span", 58000, "ea", "6-10 ft span", "/molds/c9.png", { L: 120, W: 144, H: 96, wall: 0.5, weight: 21000, makes: "Box culverts 6-10 ft span", cycles: "2,300 pours", cond: "Rebuilt 2026", stock: "In stock", lead: "Ships in 5 days", plant: "USF Tooling Div, NY", load: "n/a", std: "Inspected" }),

  // EQUIPMENT & PLANT DIES
  P("equipment", "usf-eq-si", "USF Machinery", "100-Ton Batch Cement Silo with Dust Collector", 42000, "ea", "100 ton", "/molds/t7.png", { L: 144, W: 144, H: 480, weight: 38000, year: 2020, hours: "n/a", cap: "100 tons", cond: "Inspected, running", stock: "In stock", lead: "Ships in 1-2 weeks", plant: "USF Plant Equip, NY", load: "n/a", std: "Inspected" }),
  P("equipment", "usf-eq-mx", "USF Machinery", "Twin-Shaft Concrete Batch Mixer - 3 cu yd Capacity", 67500, "ea", "3 cu yd", "/molds/c1.png", { L: 190, W: 120, H: 150, weight: 24000, year: 2021, hours: "4,200 h", cap: "3 cu yd", cond: "New Wear Plates Installed", stock: "In stock", lead: "Ships in 1-2 weeks", plant: "USF Plant Equip, OH", load: "n/a", std: "Inspected" }),
  P("equipment", "usf-eq-br", "USF Machinery", "5-Ton Overhead Plant Bridge Crane - 60 ft Span", 31800, "ea", "60 ft span", "/molds/c2.png", { L: 720, W: 120, H: 96, weight: 16500, year: 2019, hours: "n/a", cap: "5 tons", cond: "Certified Load Tested", stock: "In stock", lead: "Ships in 2 weeks", plant: "USF Plant Equip, PA", load: "n/a", std: "Inspected" })
].map((p) => ({ ...p, art: p.art || categories.find((c) => c.slug === p.cat).art }));

export const byId = Object.fromEntries(products.map((p) => [p.id, p]));
export const catOf = (slug) => categories.find((c) => c.slug === slug);
export const money = (n) => `$${Number(n).toLocaleString("en-US")}`;
export const lbs = (n) => `${Number(n).toLocaleString("en-US")} lbs`;

export function specs(p) {
  const isEq = p.cat === "equipment", isMold = p.cat === "molds", c = catOf(p.cat);
  if (isEq || isMold) {
    return [
      {
        g: "Dimensions",
        rows: [
          ["Size", p.size],
          ["Length (in)", p.L],
          ["Width (in)", p.W],
          ["Height (in)", p.H],
          [isMold ? "Steel Plate Gauge (in)" : "Rated Capacity", isMold ? p.wall : p.cap],
          ["Shipping Weight", lbs(p.weight)]
        ]
      },
      {
        g: "Tooling Details",
        rows: isMold
          ? [
              ["Produces", p.makes],
              ["Cycle Count Rating", p.cycles],
              ["QA Condition", p.cond],
              ["Steel Grade", "Q235 Reinforced Structural Steel"],
              ["Stripping Mechanism", "Cam-Lock Collapsible Core"],
              ["Surface Finish", "Precision Machined, Industrial Anti-Rust"]
            ]
          : [
              ["Manufacturer", p.brand],
              ["Model Year", p.year],
              ["Operating Hours", p.hours],
              ["Certified Capacity", p.cap],
              ["QA Condition", p.cond],
              ["Electrical", "480V 3-Phase NEMA 4X"]
            ]
      },
      {
        g: "Compliance & Logistics",
        rows: [
          ["Engineering Drawing Ready", "Yes (3D STEP & CAD PDF)"],
          ["Serial Plate Verified", "Yes - USF Certified"],
          ["AASHTO Traffic Approved", "Yes - HS-25 Heavy Service"],
          ["Availability", p.stock],
          ["Standard Lead Time", p.lead],
          ["Shipping Origin", p.plant]
        ]
      }
    ];
  }
  return [
    {
      g: "Dimensions",
      rows: [
        ["Size", p.size],
        ["Length (in)", p.L],
        ["Width (in)", p.W],
        ["Height (in)", p.H],
        ["Wall Thickness (in)", p.wall],
        ["Shipping Weight", lbs(p.weight)]
      ]
    },
    {
      g: "Engineering & Material",
      rows: [
        ["Material", "Reinforced Precast Concrete / Heavy Foundry Cast"],
        ["Compressive Strength", `${p.psi.toLocaleString("en-US")} PSI`],
        ["Load Rating", p.load],
        ["DOT Specification", p.std],
        ["Joint Design", c?.joint || "Keyway Seal"],
        ["Surface Quality", "Steel-Form Smooth finish"]
      ]
    },
    {
      g: "Installation & Delivery",
      rows: [
        ["Lifting Inserts", "OSHA & PCI Certified Rigging Anchors"],
        ["Bedding Standard", "Compacted Crushed Stone / ASTM C33"],
        ["Buy America Mandate", "100% Compliant"],
        ["Inventory Status", p.stock],
        ["Dispatch Lead Time", p.lead],
        ["Plant Origin", p.plant]
      ]
    }
  ];
}
