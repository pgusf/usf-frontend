export const heroTabs = [
  { label: "All products", slug: "all" },
  { label: "Manholes", slug: "manholes" },
  { label: "Molds", slug: "molds" },
  { label: "Equipment", slug: "equipment" },
];
export const heroChips = ["Manholes", "Box culverts", "Leaching galleys", "Utility vaults", "Double tees"];
export const heroStats = [
  { n: "184", l: "precast product lines" },
  { n: "13", l: "ways to move precast" },
  { n: "12", l: "industry roles connected" },
];
export const standards = ["ASTM C478", "HL-93", "PCI Certified", "Box Culverts", "Buy America", "AASHTO M170",
  "Double Tees", "NPCA Plants", "H-20 Traffic Rated", "Hollowcore", "ASTM C1577", "Lift Stations",
  "DOT Approved", "Grease Interceptors", "ACI 318", "Steel Molds"];

export const offerings = [
  { t: "Precast products", d: "Buy straight from the plants that cast it: stormwater, utility vaults, road and bridge units, structural systems.", stat: "184 product lines", cta: "Browse products", to: "/category/all" },
  { t: "Plant & equipment", d: "Trade, lease or sell batch plants, silos, mixers and casting machines with cycle count and service history on the lot.", stat: "Inspected lots", cta: "Browse equipment", to: "/category/equipment" },
  { t: "Molds & forms", d: "Buy, rent, lease or barter steel production molds. Stripping sequence, draft angles and cam-lock fit are checked first.", stat: "Checked before loading", cta: "Browse molds", to: "/category/molds" },
  { t: "Engineering & standards", d: "ASTM, AASHTO and state DOT drawings, CAD details, connection details and load tables. No sign-up needed.", stat: "Free to view", cta: "View standards", to: "/engineering" },
];

export const roles = [
  { n: "Manufacturers", d: "Precast plants and producers", to: "/plants" },
  { n: "Molds & Forms", d: "Steel molds, forms and tooling makers", to: "/category/molds" },
  { n: "Engineering", d: "Design, detailing and stamped PE", to: "/engineering" },
  { n: "Architects", d: "Architectural precast and facades", to: "/products/architectural" },
  { n: "Testing", d: "Batch, break and cylinder testing", to: "/services/testing" },
  { n: "Labs", d: "Accredited materials testing labs", to: "/services/labs" },
  { n: "Metal suppliers", d: "Rebar, strand, mesh and structural steel", to: "#" },
  { n: "Foundries", d: "Castings and custom metal forms", to: "#" },
  { n: "Parts", d: "Plant tooling and wear parts", to: "/equipment/parts" },
  { n: "Workforce", d: "Certified plant crews and skilled labor", to: "/services/workforce" },
  { n: "Insurances", d: "Plant liability, cargo and bonding", to: "/services/insurance" },
  { n: "Inspection Agencies", d: "Third-party plant and QA inspection", to: "/services/inspection" },
];

export const channels = [
  { n: "USF Foundry", tag: "Heavy casting dies & precision molds", give: "Custom CAD / Spec", get: "PE-stamped tooling", to: "/category/molds" },
  { n: "Loaners", tag: "Lend or borrow between plants", give: "An idle mold", get: "A mold for one run", to: "/exchange/loaners" },
  { n: "Buy", tag: "Find it, spec it, order it", give: "Your spec", get: "A verified plant's quote", to: "/category/all" },
  { n: "Sell", tag: "List once, reach everyone", give: "Product, surplus or tooling", get: "Matched buyers", to: "/sell" },
  { n: "Rent", tag: "Tooling by the month", give: "A monthly fee", get: "Steel molds, no purchase", to: "/exchange/rent" },
  { n: "Lease", tag: "Long-term tooling, no capex", give: "A lease term", get: "Tooling without the capital outlay", to: "/exchange/rent?mode=lease" },
  { n: "Trade", tag: "Swap what you have for what you need", give: "Idle stock", get: "Stock you need. No cash across the table", to: "/exchange/trade" },
  { n: "Repair", tag: "Back to spec, back to pouring", give: "A worn mold", get: "Restored by certified technicians", to: "/services/repair" },
  { n: "Auctions", tag: "Bid, consign, liquidate", give: "Lots, inspected first", get: "Live, timed or sealed-bid sale", to: "/auctions" },
  { n: "Donate", tag: "Turn surplus into impact", give: "Surplus plant", get: "Schools and start-up yards equipped", to: "/exchange/donate" },
  { n: "Consignment", tag: "Consign surplus, we manage the sale", give: "Your surplus", get: "A managed sale", to: "/exchange/consignment" },
  { n: "Group Buy", tag: "Combine orders for volume pricing", give: "Your order", get: "Volume pricing", to: "/exchange/group-buy" },
  { n: "Make an Offer", tag: "Name your price, negotiate direct", give: "Your price", get: "A direct negotiation", to: "/exchange/make-an-offer" },
];

export const loop = [
  { t: "Post it with a live video", d: "Idle molds, overruns, parked machines. Show the real unit." },
  { t: "Matched to open buyer requests", d: "Buyers within freight distance see it first." },
  { t: "Inspected and paid through escrow", d: "Serial plate and hour meter on camera. Funds held until it ships." },
  { t: "Cash in your account", d: "A dead asset becomes working capital." },
];

export const specGroups = [
  { g: "Load & traffic", f: ["H-20 / HS20-44", "HL-93", "HS-25", "Non-traffic", "Incidental traffic", "Airport", "Rail"] },
  { g: "Manhole", f: ["Inside diameter", "Laid height", "Base type", "Cone type", "Gasket type", "Bury depth"] },
  { g: "Box culvert", f: ["Clear span", "Clear rise", "Unit length", "Wall thickness", "Cover depth"] },
  { g: "Inlets", f: ["4' invert", "5' invert", "Variable invert", "Throat length", "Armored"] },
  { g: "Vaults", f: ["Lid style", "Lid label", "Traffic rated", "Has floor", "Inside dimensions"] },
  { g: "Molds", f: ["Mold material", "Produces", "Cycle count", "Adjustable"] },
  { g: "Equipment", f: ["Manufacturer", "Year", "Operating hours", "Pours", "Capacity"] },
  { g: "Compliance", f: ["ASTM", "AASHTO", "ACI", "PCI", "NPCA", "Agency approval"] },
];

export const life = [
  { t: "Manufactured", d: "XYZ Forms, 2019. Steel 3ft leaching galley mould." },
  { t: "Purchased", d: "ABC Precast, March 2019." },
  { t: "In production", d: "1,250 pours logged across six years." },
  { t: "Refurbished", d: "Wear surfaces reworked, 2025." },
  { t: "Inspected", d: "Third-party condition report with video." },
  { t: "Appraised", d: "Market, replacement and auction values." },
  { t: "Listed", d: "For sale, for rent and open to trade, all at once." },
  { t: "Resold", d: "New owner. The record follows the asset." },
];

export const services = [
  { t: "System design", d: "Structural systems, connections and constructability from concept to final design." },
  { t: "Production support", d: "Plant setup, mold specification, process optimisation and QC systems." },
  { t: "Logistics & supply chain", d: "Route planning, permits, crane coordination, storage and yard services." },
  { t: "Installation support", d: "Erection sequencing, rigging plans and field issue resolution." },
  { t: "Modeling & detailing", d: "Revit and Tekla models, clash detection, 4D scheduling and model QA." },
  { t: "Consultancy", d: "Business, plant and technology advisory for owners and operators." },
];

export const community = [
  { t: "Ask an Expert", b: "Accepted answers", d: "Route a question to engineers, QC, production or modeling specialists." },
  { t: "Open Mind", b: "IP notice enforced", d: "Share a concept before manufacturing. Vote, refine, convert to a custom request." },
  { t: "Unlisted RFQs", b: "Paid help available", d: "Post the unusual production problem or the one-off part request." },
  { t: "Innovation Playground", b: "Verified first", d: "Show a new invention on video. It is verified before it goes public." },
  { t: "Groups", b: "Moderated", d: "Regional, professional, Women in Precast, students and young precasters." },
  { t: "Reputation", b: "Leaderboards", d: "Points, expert levels and accepted-answer rewards." },
];
export const jobs = [
  { t: "Job board", d: "Estimators, detailers, QC technicians, plant managers, crane operators, welders." },
  { t: "Crew sharing", d: "Post surplus crew or request temporary crew, with credentials verified." },
  { t: "Apprenticeships", d: "Programmes, internships and scholarships from plants and associations." },
  { t: "Credential wallet", d: "Certifications per worker with expiry reminders and employer verification." },
  { t: "Mentorship", d: "Match young precasters with people who have done it for thirty years." },
  { t: "Women in Precast", d: "A group, a pipeline and a visible presence in the industry." },
];

export const faqs = [
  { q: "Does it cost anything to list?", a: "No. Applying and listing are free while you onboard. We would rather have real inventory on the platform than a paywall in front of an empty catalogue." },
  { q: "Do I have to publish my prices?", a: "No. Most engineered precast is estimated per job, so \"on request\" is a normal state here. Commodity items and ready stock can carry a fixed or tiered price." },
  { q: "Why do you ask for video on used equipment?", a: "A buyer two states away cannot inspect it. A running video with the hour meter and serial plate on camera turns a listing into a sale. It is encouraged, not mandatory." },
  { q: "Who can download my drawings?", a: "You choose per document: public, registered users, members, verified professionals, project team, or private. Every download is logged." },
  { q: "How do you verify a plant?", a: "Business registration, EIN and address, then facility and capacity checks, then certifications with numbers and expiry dates. Each check expires on its own schedule." },
  { q: "Is this only for the USA?", a: "USA first. Standards, approvals, tax and freight are modelled on US practice. Canada and Mexico follow." },
];

export const paths = [
  { t: "Source a product", d: "Post an RFQ and reach every verified plant that can deliver to your site.", cta: "Post an RFQ", to: "/rfq/new" },
  { t: "Sell your inventory", d: "List products, surplus, used equipment and tooling. Free to apply.", cta: "List your products", to: "/sell" },
  { t: "Talk to an engineer", d: "Send drawings or specs and get a quick estimate.", cta: "Request pricing", to: "/services/custom-orders" },
  { t: "Join the network", d: "Watch, learn, ask and contribute. A free account opens the whole United States Foundries portal.", cta: "Create an account", to: "/signup" },
];
