"use strict";
/* Authored page content for Melinda's Anger Management.
 * Pure data (no imports). Consumed by generate.js.
 * Local angles are varied per page to keep the content ledger non-redundant:
 * older colonial/Tudor housing stock, freeze-thaw winters, finished basements,
 * mature oak/maple roots, hard well water in outer areas, high spring water
 * table, cast-iron/galvanized legacy pipe, septic in unsewered pockets, etc. */

// ------------------------------------------------------------------
// CATEGORY PAGES (5)
// ------------------------------------------------------------------
const categories = [
  {
    slug: "drainage-service-westchester-ny",
    canonical: "Drainage Service",
    tier: 1,
    hero: { img: "hero-drainage.webp", alt: "Plumber inspecting a residential main drain line in a clean basement" },
    ogImg: "hero-drainage.webp",
    preload: "hero-drainage.webp",
    title: "Drainage Service in Westchester County, NY | Melinda's Anger Management",
    metaDesc: "Reliable drainage service for Westchester County, NY homes and small businesses. Slow drains, clogs, sewer lines, and backups fixed the right way. Call for same-day help.",
    h1: "Dependable Drainage Service in Westchester County, NY",
    subhead: "From a slow kitchen sink to a backed-up main line, we find the real cause and clear it — cleanly, and with pricing you hear before we start.",
    intro: [
      "When water drains slowly or backs up, it's easy to reach for a bottle of chemical cleaner and hope. Most of the time that only softens the problem for a few days. We take a different approach: we find out why the drain is failing, then fix that cause so it stays clear.",
      "Drainage is one of the things we're known for around Armonk and the rest of Westchester. Older homes here often have a mix of pipe materials and decades of buildup, and yards full of mature trees send roots toward any small crack in a line. We work on all of it, for both homes and small commercial spaces.",
    ],
    sections: [
      { h2: "Drainage services we handle", blocks: [
        { p: "Drainage covers a lot more than a single clogged sink. Here's the range of drain and sewer work we do across Westchester County:" },
        { childlist: true },
      ]},
      { h2: "Signs your drains need attention", blocks: [
        { p: "A drain rarely fails all at once. It gives you warnings first, and catching them early is almost always cheaper than waiting for a backup into the house." },
        { checklist: [
          "Water pools in the sink, tub, or shower and drains slowly",
          "Gurgling sounds from a drain when another fixture runs",
          "A sewer or musty smell near a floor drain or in the basement",
          "More than one fixture backing up at the same time (often a main-line issue)",
          "Water backing up in the lowest drain in the house after heavy use",
        ]},
      ]},
      { h2: "What causes drainage problems in Westchester homes", blocks: [
        { p: "Grease, soap, hair, and food waste build up on pipe walls over years until the opening narrows to nothing. That's the common one. But in this area two local factors show up again and again." },
        { p: "First, tree roots. Westchester lots are full of mature oaks and maples, and their roots are drawn to the small amount of moisture leaking from an aging clay or cast-iron sewer joint. Once inside, they grow into a mat that catches everything. Second, older pipe. Many homes here still have original cast-iron or clay drain lines that have started to corrode, sag, or crack, which slows flow and gives roots a way in." },
      ]},
      { h2: "How we diagnose and clear a drain", blocks: [
        { p: "We start by figuring out where the blockage actually is, rather than snaking blindly. For a stubborn or repeat problem we can put a camera down the line to see the exact spot and cause. Then we match the tool to the job: a cable machine for a routine clog, high-pressure water jetting to scour years of grease and scale off the pipe walls, or a spot repair when the pipe itself is the problem." },
        { outbound: true },
      ]},
      { h2: "Keeping drains clear after we leave", blocks: [
        { p: "Once your line is flowing again, a few habits keep it that way: keep grease and coffee grounds out of the kitchen sink, use strainers on tub and shower drains, and never treat the toilet as a trash can. For homes with a history of root intrusion, a scheduled cleaning once a year is far cheaper than an emergency backup on a holiday weekend." },
        { p: "If your home is on a septic system, drainage and septic health are connected — what goes down the drain ends up in the tank, so the same good habits protect both." },
      ]},
    ],
    childrenLinks: [
      { slug: "drain-cleaning-westchester-ny", anchor: "clear a slow or clogged household drain", desc: "sinks, tubs, showers, and floor drains" },
      { slug: "hydro-jetting-westchester-ny", anchor: "scour a line with high-pressure water jetting", desc: "for heavy grease and scale buildup" },
      { slug: "sewer-line-repair-westchester-ny", anchor: "repair a damaged or failing sewer line", desc: "cracks, root intrusion, and collapses" },
      { slug: "sewer-camera-inspection-westchester-ny", anchor: "see inside the pipe with a camera inspection", desc: "pinpoints the problem before we dig" },
      { slug: "grease-trap-cleaning-westchester-ny", anchor: "keep a commercial grease trap flowing", desc: "for restaurants and small kitchens" },
    ],
    outbound: { url: "https://www.epa.gov/watersense", anchor: "water-efficient fixtures", lead: "Cutting down on what you send through the pipes helps too — the EPA's", tail: "put less strain on your whole drainage system over time." },
    faqs: [
      { q: "Are chemical drain cleaners bad for my pipes?", a: "Used often, yes. They generate heat and can damage older metal pipes and pipe seals, and they rarely clear the real blockage. We'd rather clear the line mechanically and fix the cause." },
      { q: "How do I know if it's one drain or my main line?", a: "If a single fixture is slow, it's usually a local clog. If several fixtures back up at once — or the lowest drain in the house floods when you run water upstairs — that points to the main line, which we'd inspect with a camera." },
      { q: "Can tree roots really get into my pipes?", a: "They do it constantly in Westchester. Roots find the tiny bit of moisture at an aging pipe joint and grow inside. A camera inspection shows exactly where, and jetting or a spot repair takes care of it." },
      { q: "Do you handle drainage for small businesses too?", a: "Yes. We work on light commercial drains, floor drains, and grease traps for small storefronts and kitchens, not just homes." },
      { q: "Will you tell me the price before you start?", a: "Always. We look at the problem, explain your options, and give you upfront pricing before any work begins — no surprises when we're done." },
    ],
  },

  {
    slug: "septic-system-service-westchester-ny",
    canonical: "Septic System Service",
    tier: 2,
    hero: { img: "hero-septic.webp", alt: "Plumber servicing a residential septic system access lid in a backyard" },
    ogImg: "hero-septic.webp",
    title: "Septic System Service in Westchester County, NY | Melinda's Anger Management",
    metaDesc: "Septic-connected plumbing service for Westchester County, NY homes. We handle the plumbing side of your septic system — backups, slow drains, and tank service coordination.",
    h1: "Septic System Service for Westchester County, NY Homes",
    subhead: "Plenty of homes in the outer parts of Westchester run on septic. We handle the plumbing that connects to your system and help you keep it healthy.",
    intro: [
      "Not every home in Westchester is on a municipal sewer. In the more rural pockets around Bedford and outer Armonk, plenty of properties rely on a septic system in the yard — and when something goes wrong, it shows up first as a plumbing problem inside the house.",
      "We handle the plumbing side of septic-connected homes: the drains and lines that feed the tank, the warning signs of a system in trouble, and coordinating tank service when it's due.",
    ],
    sections: [
      { h2: "Septic-related services we provide", blocks: [
        { p: "Here's the septic-connected plumbing work we take on for local homeowners:" },
        { childlist: true },
      ]},
      { h2: "Warning signs of a septic problem", blocks: [
        { p: "A septic issue usually announces itself indoors before you ever see anything in the yard. Watch for these:" },
        { checklist: [
          "Several drains in the house running slow at the same time",
          "Gurgling in the toilets or drains after normal water use",
          "Sewage smells indoors or near the drain field outside",
          "Soggy, unusually green grass over the tank or field",
          "Backups in the lowest drains after laundry or long showers",
        ]},
      ]},
      { h2: "Why septic care matters more here", blocks: [
        { p: "A septic system is a living, on-site treatment plant, and it's sensitive to what you put into it. Homes in this area often sit on heavy clay or rocky soil that drains slowly, which puts extra stress on the drain field. Cold winters can also slow the bacterial action a healthy tank depends on." },
        { p: "That's why what happens at the drain matters so much on a septic home — harsh chemicals, grease, and non-flushable items all shorten the life of the system." },
      ]},
      { h2: "How we approach septic-connected plumbing", blocks: [
        { p: "When you call us about a septic-related backup, we start inside: we confirm whether the problem is a simple clog in the house line or something reaching back to the tank. We can camera the line to tell the difference. From there we clear what we can on the plumbing side and let you know clearly if the tank itself needs pumping or a specialist's attention." },
        { outbound: true },
      ]},
      { h2: "Protecting your system between visits", blocks: [
        { p: "The best septic care is boring on purpose: spread out laundry loads instead of doing five in a day, keep grease and wipes out of the drains, and have the tank pumped on schedule for its size and your household. Know where your tank and field are, and keep heavy vehicles off them." },
        { p: "Do those few things and a septic system will serve a Westchester home quietly for decades." },
      ]},
    ],
    childrenLinks: [
      { slug: "septic-tank-service-westchester-ny", anchor: "keep a septic tank serviced and pumped on schedule", desc: "the core of a healthy system" },
    ],
    outbound: { url: "https://www.epa.gov/septic", anchor: "how a septic system works", desc: "", lead: "If you're new to septic living, the EPA's plain-language guide to", tail: "is worth ten minutes of your time." },
    faqs: [
      { q: "How often should my septic tank be pumped?", a: "For most households it's every three to five years, but it depends on tank size and how many people live in the home. We can help you figure out the right interval and coordinate the pumping." },
      { q: "What should never go into a septic system?", a: "Grease, wipes (even 'flushable' ones), paper towels, harsh chemicals, and paint. They either clog the lines or kill the bacteria your tank needs to work." },
      { q: "My drains are slow — is it the septic tank or a clog?", a: "It can be either. We check the house-side plumbing first and can run a camera to see whether the trouble is a simple clog or something reaching the tank." },
      { q: "Do you pump the tank yourselves?", a: "We handle the plumbing side and coordinate tank pumping with the right service. We'll always tell you clearly what the system needs." },
      { q: "Is septic common in the Armonk area?", a: "In the more rural parts of Westchester, yes — plenty of homes around Bedford and outer Armonk run on septic rather than municipal sewer." },
    ],
  },

  {
    slug: "gasfitter-westchester-ny",
    canonical: "Gasfitter",
    tier: 2,
    hero: { img: "hero-gasfitter.webp", alt: "Plumber connecting a residential gas line to a boiler with a pipe wrench" },
    ogImg: "hero-gasfitter.webp",
    title: "Gasfitter in Westchester County, NY | Melinda's Anger Management",
    metaDesc: "Licensed gasfitter serving Westchester County, NY. Safe gas line repair, boiler and gas water heater work for homes. Careful, code-conscious workmanship. Call today.",
    h1: "Licensed Gasfitter Serving Westchester County, NY",
    subhead: "Gas work is no place to cut corners. We handle gas lines, boilers, and gas-fired appliances carefully, with safety first every time.",
    intro: [
      "Gas powers a lot of what keeps a Westchester home comfortable — the boiler, the water heater, the range. When a gas connection needs work, it has to be done right, because there's no margin for a sloppy job.",
      "As your licensed gasfitter, we handle the gas side of your plumbing with the care it demands: proper materials, correct connections, and testing before we call it done.",
    ],
    sections: [
      { h2: "Gas services we handle", blocks: [
        { p: "Our gas-fitting work for local homes covers:" },
        { childlist: true },
      ]},
      { h2: "Signs of a gas problem you shouldn't ignore", blocks: [
        { p: "Gas issues are the kind you act on immediately. If you notice any of these, get people out and call from outside:" },
        { checklist: [
          "A rotten-egg or sulfur smell near an appliance or line",
          "A hissing sound near a gas connection",
          "A pilot light that won't stay lit",
          "Higher-than-normal gas bills with no change in use",
          "Dead or dying plants near a buried gas line outside",
        ]},
      ]},
      { h2: "Why careful gas work matters", blocks: [
        { p: "A gas leak is a safety issue, plain and simple. Older Westchester homes sometimes have aging black-iron gas piping, connections that were added onto over the years, or appliances that have outlived their original setup. Each of those is a place where a small problem can become a serious one." },
        { p: "We treat every gas job the same way: the right pipe and fittings, connections made properly, and a pressure test to confirm there are no leaks before we sign off." },
      ]},
      { h2: "How we handle a gas job", blocks: [
        { p: "We start by understanding what you need — a repair, a new appliance connection, or a boiler swap. We shut off and isolate the line safely, do the work with correct materials, and then test the connection before restoring service. If we ever find something outside our lane, we tell you straight rather than guessing." },
        { outbound: true },
      ]},
      { h2: "Keeping your gas appliances safe", blocks: [
        { p: "Have gas appliances checked periodically, keep the area around your boiler and water heater clear, and make sure you have working carbon-monoxide detectors on every level of the home. If an appliance ever behaves oddly — strange flame color, soot, odd smells — call before it becomes an emergency." },
        { p: "Small attention now prevents the kind of gas problem nobody wants to deal with later." },
      ]},
    ],
    childrenLinks: [
      { slug: "gas-line-repair-westchester-ny", anchor: "fix a leaking or damaged gas line", desc: "safe diagnosis and repair" },
      { slug: "gas-water-heater-installation-westchester-ny", anchor: "install a gas water heater correctly", desc: "proper venting and connections" },
      { slug: "boiler-installation-westchester-ny", anchor: "replace an aging home boiler", desc: "for reliable winter heat and hot water" },
    ],
    outbound: { url: "https://www.cdc.gov/carbon-monoxide/about/", anchor: "carbon monoxide safety", lead: "Because gas appliances can produce carbon monoxide when they malfunction, the CDC's guidance on", tail: "is worth reading, and we recommend detectors on every floor." },
    faqs: [
      { q: "Do I really need a licensed person for gas work?", a: "Yes. Gas work carries real safety and code requirements. A licensed gasfitter uses the right materials and tests the connection — it's not a DIY job." },
      { q: "I smell gas — what should I do right now?", a: "Leave the house, don't flip any switches or light anything, and call your gas utility and us from outside. We'll respond quickly." },
      { q: "Can you connect a new gas range or dryer?", a: "Yes, we handle gas appliance connections as part of our gasfitting work, done properly and leak-tested." },
      { q: "How long does a gas water heater or boiler swap take?", a: "Most water heater swaps are a same-day job; a boiler replacement usually takes longer. We'll give you a clear timeline and upfront pricing before we start." },
      { q: "Do you test for leaks after the work?", a: "Every time. We pressure-test the connection and confirm there are no leaks before we restore service and call the job done." },
    ],
  },

  {
    slug: "bathroom-remodeler-westchester-ny",
    canonical: "Bathroom Remodeler",
    tier: 2,
    hero: { img: "hero-bathroom.webp", alt: "Newly renovated modern residential bathroom with new fixtures and tiled shower" },
    ogImg: "hero-bathroom.webp",
    title: "Bathroom Remodeler in Westchester County, NY | Melinda's Anger Management",
    metaDesc: "Bathroom plumbing and remodeler services in Westchester County, NY. Fixture upgrades, showers, tubs, and full bathroom plumbing done cleanly by a licensed plumber.",
    h1: "Bathroom Remodeler Plumbing in Westchester County, NY",
    subhead: "Updating a bathroom is one of the best things you can do for an older Westchester home. We handle the plumbing side so the finished room works as good as it looks.",
    intro: [
      "A bathroom update is where a lot of Westchester homeowners start, and for good reason — it's the room you use every day, and dated plumbing behind the walls is often the real reason a bathroom feels tired.",
      "We focus on the plumbing side of a bathroom project: moving and updating supply and drain lines, and installing the fixtures cleanly and correctly so the finished space is reliable, not just pretty.",
    ],
    sections: [
      { h2: "Bathroom plumbing services we offer", blocks: [
        { p: "Whether it's one new fixture or a full plumbing refresh, here's what we handle in the bathroom:" },
        { childlist: true },
      ]},
      { h2: "Signs your bathroom plumbing is due for an update", blocks: [
        { p: "It's not always about looks. These are the practical signs the plumbing behind an older bathroom is ready for attention:" },
        { checklist: [
          "Low or uneven water pressure at the sink or shower",
          "A toilet that rocks, runs, or has been repaired repeatedly",
          "Rust-colored water or staining from aging supply lines",
          "A tub or shower valve that's hard to control or leaks",
          "Signs of past water damage around the vanity or under the floor",
        ]},
      ]},
      { h2: "What older Westchester bathrooms often hide", blocks: [
        { p: "Many homes in this area were built decades ago, and their bathrooms often still carry the original galvanized supply pipe, dated shut-off valves, and drain lines that weren't sized for modern fixtures. Opening up a wall during a remodel is the ideal time to correct all of that while it's accessible." },
        { p: "Getting the plumbing right during the remodel — rather than working around it — is what separates a bathroom that lasts from one that gives you trouble a year later." },
      ]},
      { h2: "How we work on a bathroom project", blocks: [
        { p: "We start by understanding your plan and looking at what's behind the walls. We update supply and drain lines where they need it, set the new fixtures level and sealed, and test everything under real use before we finish. We keep the work area clean and respect that it's your home, not a job site." },
        { outbound: true },
      ]},
      { h2: "Making the new bathroom last", blocks: [
        { p: "A well-plumbed bathroom is low-maintenance by design. Reseal caulk lines when they age, address a running toilet or dripping faucet early, and don't ignore a slow drain — catching small issues keeps them from becoming the water damage that ruins a fresh remodel." },
        { p: "Done right, an updated bathroom should give you many quiet, trouble-free years." },
      ]},
    ],
    childrenLinks: [
      { slug: "bathroom-plumbing-remodeling-westchester-ny", anchor: "handle the plumbing behind a bathroom remodel", desc: "supply and drain updates" },
      { slug: "toilet-installation-westchester-ny", anchor: "set a new toilet level and leak-free", desc: "efficient, properly sealed" },
      { slug: "shower-installation-westchester-ny", anchor: "plumb a new shower", desc: "valves, drains, and connections" },
      { slug: "bathtub-installation-westchester-ny", anchor: "install a new bathtub", desc: "soaking tubs and standard tubs" },
      { slug: "shower-valve-replacement-westchester-ny", anchor: "replace a worn shower valve", desc: "for steady temperature and pressure" },
      { slug: "urinal-installation-westchester-ny", anchor: "add a urinal for a commercial restroom", desc: "light commercial fixtures" },
    ],
    outbound: { url: "https://www.epa.gov/watersense/bathroom", anchor: "WaterSense bathroom fixtures", lead: "If you're choosing new fixtures, the EPA's", tail: "can cut water use noticeably without giving up performance." },
    faqs: [
      { q: "Do you do the full remodel or just the plumbing?", a: "We focus on the plumbing side — supply lines, drains, and fixture installation. We work well alongside your contractor or tile installer on a larger project." },
      { q: "Should I update the pipes during a bathroom remodel?", a: "If your home still has old galvanized supply lines or undersized drains, a remodel is the smartest time to update them while the walls are open. It costs far less than doing it later." },
      { q: "Can you move a toilet or sink to a new spot?", a: "Often, yes — it depends on the existing drain layout. We'll look at what's behind the walls and tell you honestly what's practical." },
      { q: "How long does bathroom plumbing work take?", a: "A single fixture is usually same-day. A larger plumbing refresh depends on scope; we'll give you a clear timeline upfront." },
      { q: "Will you keep the mess down?", a: "Yes. Clean, respectful work in your home is something we take seriously — we protect the space and clean up when we're done." },
    ],
  },

  {
    slug: "water-damage-restoration-westchester-ny",
    canonical: "Water Damage Restoration Service",
    tier: 2,
    hero: { img: "hero-water-damage.webp", alt: "Plumber using electronic leak detection equipment near a wall in a home" },
    ogImg: "hero-water-damage.webp",
    title: "Water Damage Restoration Service in Westchester County, NY | Melinda's Anger Management",
    metaDesc: "Water damage restoration service plumbing for Westchester County, NY. We stop the leak at the source — burst pipes, hidden leaks, sump pump failures — fast. Call now.",
    h1: "Water Damage Restoration Service in Westchester County, NY",
    subhead: "When water is where it shouldn't be, the first job is stopping it. We find and fix the plumbing source of water damage so the cleanup can actually hold.",
    intro: [
      "Water damage is one of the most stressful things that can happen in a home, and in Westchester it comes from a few predictable places: a pipe that froze and burst in a January cold snap, a slow hidden leak behind a wall, or a sump pump that quit during a heavy spring rain.",
      "We handle the plumbing side of water damage — the part that actually stops the water. Fixing the source first is what keeps the damage from coming right back after everything's been dried out.",
    ],
    sections: [
      { h2: "Water damage plumbing services we provide", blocks: [
        { p: "These are the leak- and flood-related plumbing problems we take on:" },
        { childlist: true },
      ]},
      { h2: "Signs of hidden water damage", blocks: [
        { p: "The worst water damage is the kind you don't see right away. These clues mean water is getting somewhere it shouldn't:" },
        { checklist: [
          "A musty smell that doesn't go away, especially in the basement",
          "Staining or bubbling on walls or ceilings",
          "A spike in the water bill with no change in habits",
          "Warm or damp spots on the floor (a possible slab leak)",
          "The sound of running water when everything is turned off",
        ]},
      ]},
      { h2: "Why Westchester homes are prone to it", blocks: [
        { p: "This region hits plumbing from both directions. Winters bring hard freezes that can burst an exposed or poorly insulated pipe, and springs bring heavy rain and a high water table that overwhelm a basement without a working sump pump. Many homes here also have finished basements, which turns a small amount of water into an expensive problem fast." },
        { p: "Because so much of the risk is seasonal and predictable, a lot of water damage is genuinely preventable with the right plumbing in place." },
      ]},
      { h2: "How we respond to a water problem", blocks: [
        { p: "The first thing we do is find and stop the source — a burst pipe, a failed valve, a hidden leak, or a dead sump pump. We use leak detection tools when the source isn't obvious, so we're not opening walls we don't need to. Once the water stops, we make the plumbing repair solid and tell you clearly what happened and how to keep it from repeating." },
        { outbound: true },
      ]},
      { h2: "Preventing the next one", blocks: [
        { p: "A few upgrades pay for themselves the first time they save you: insulate exposed pipes before winter, install a sump pump (with a battery backup if your basement is finished), and consider leak sensors near the water heater and washing machine. Knowing where your main shut-off is — and that it works — turns a disaster into a puddle." },
        { p: "We're glad to walk your home and point out the specific weak spots worth addressing before they cost you." },
      ]},
    ],
    childrenLinks: [
      { slug: "leak-detection-westchester-ny", anchor: "track down a hidden leak", desc: "before it becomes visible damage" },
      { slug: "slab-leak-repair-westchester-ny", anchor: "repair a leak under a concrete slab", desc: "warm spots and unexplained water" },
      { slug: "burst-pipe-repair-westchester-ny", anchor: "fix a pipe that has burst", desc: "fast source control" },
      { slug: "frozen-pipe-repair-westchester-ny", anchor: "thaw and repair a frozen pipe", desc: "before it splits open" },
      { slug: "sump-pump-installation-westchester-ny", anchor: "add a sump pump that keeps the basement dry", desc: "with backup options" },
      { slug: "water-leak-sensor-installation-westchester-ny", anchor: "get an early warning with leak sensors", desc: "catch water before it spreads" },
    ],
    outbound: { url: "https://www.fema.gov/flood-insurance", anchor: "flood and water damage preparedness", lead: "For the bigger picture on protecting a home, FEMA's information on", tail: "pairs well with getting the plumbing side right." },
    faqs: [
      { q: "Do you do the drying and rebuilding too?", a: "We handle the plumbing source — stopping the leak and making the repair. That's the piece that keeps damage from returning. We work alongside restoration crews who handle drying and rebuilding." },
      { q: "How fast can you stop an active leak?", a: "Same-day whenever we can, and faster for an active emergency. The first priority is always shutting the water off at the source." },
      { q: "Can you find a leak inside a wall without tearing it apart?", a: "Usually. We use leak detection equipment to narrow down the location so we open only what we have to." },
      { q: "What's the number one way to prevent water damage here?", a: "For Westchester, it's a tie between insulating pipes against winter freezes and having a working sump pump (ideally with battery backup) for spring rain." },
      { q: "Where's my main water shut-off?", a: "It's usually where the water line enters the house, often near the front foundation or the water meter. If you're not sure, we'll show you and make sure it works while we're there." },
    ],
  },
];

const { services } = require("./services");

// ------------------------------------------------------------------
// HOMEPAGE
// ------------------------------------------------------------------
const homepage = {
  slug: "", type: "home",
  title: "Plumber in Westchester County, NY | Melinda's Anger Management",
  metaDesc: "Licensed, insured plumber based in Armonk, NY, serving Westchester County. Emergency repairs, water heaters, drains, and more. Same-day service and upfront pricing.",
  ogImg: "hero-home.webp", preload: "hero-home.webp",
  h1: "Your Licensed, Insured Plumber in Westchester County, NY",
  subhead: "Based in Armonk and serving communities across Westchester County, we've spent over 15 years handling everything from midnight emergencies to new water heaters — with honest advice, clean work, and pricing you hear before we start.",
  whyChoose: [
    { h: "Over 15 years of experience", p: "We've seen just about every plumbing problem a Westchester home can throw at us, and that experience means faster diagnosis and fewer surprises." },
    { h: "Licensed, insured, and local", p: "We're a Westchester County licensed plumber and a locally owned small business — not a national franchise reading from a script." },
    { h: "Same-day and emergency service", p: "When something goes wrong, we answer the phone and get there fast. Same-day service is available, and emergencies get priority." },
    { h: "Upfront pricing, always", p: "We look at the problem, explain your options, and give you the price before any work begins. No pressure, no surprise bills." },
  ],
  priorities: [
    { slug: "emergency-plumbing-repair-westchester-ny", img: "hero-emergency.webp", h2: "Emergency Plumbing Repair",
      paras: [
        "When a pipe bursts or a drain backs up into the house, every minute counts. We answer the phone, get to you fast, and stop the damage before it spreads through your floors and walls.",
        "Burst pipes, sewer backups, no hot water in the dead of winter — these are the calls we're built for. We shut the water off, find the real cause, and make a repair that holds, all with upfront pricing even under pressure.",
      ], anchor: "our around-the-clock emergency plumbing help" },
    { slug: "water-heater-installation-westchester-ny", img: "hero-water-heater.webp", h2: "Water Heater Installation",
      paras: [
        "A failing water heater doesn't have to mean cold showers and a flooded basement. We install tank and tankless units sized correctly for your home, so you get dependable hot water for years.",
        "We help you choose the right unit for how your household actually uses hot water — no pushing you toward the priciest option — and we handle the connections and venting cleanly and to code.",
      ], anchor: "professional water heater installation done right" },
    { slug: "drainage-service-westchester-ny", img: "hero-drainage.webp", h2: "Drainage Service",
      paras: [
        "Slow drains and backups are one of the things we're known for around here. Instead of just pushing a clog down the line, we find out why the drain is failing and fix that cause so it stays clear.",
        "From a single slow sink to a root-choked main line, we have the tools to handle it — cable machines, high-pressure jetting, and camera inspections to see exactly what's going on inside your pipes.",
      ], anchor: "our complete drainage and sewer service" },
    { slug: "drain-cleaning-westchester-ny", img: "hero-drain-cleaning.webp", h2: "Drain Cleaning",
      paras: [
        "The everyday clog — the kitchen sink that won't empty, the shower you stand ankle-deep in — is one of the most satisfying things we fix. We clear it properly and tell you how to keep it from coming back.",
        "For older Westchester homes with cast-iron pipe that grabs everything, or yards full of roots reaching for the sewer line, we get to the bottom of repeat clogs instead of treating the same symptom over and over.",
      ], anchor: "fast, thorough drain cleaning" },
  ],
  faqs: [
    { q: "What areas do you serve?", a: "We're based in Armonk and serve Westchester County, including Pleasantville, Mount Kisco, Yonkers, Bedford, and Scarsdale." },
    { q: "Do you offer same-day and emergency service?", a: "Yes. Same-day service is available, and we treat emergencies like burst pipes and backups as a priority — we answer the phone and get there fast." },
    { q: "Are you licensed and insured?", a: "Yes. We're a Westchester County licensed plumber and fully insured, for both residential and light commercial work." },
    { q: "Will I know the price before you start?", a: "Always. We diagnose the problem, explain your options, and give you upfront pricing before any work begins — no surprises." },
    { q: "Do you work on both homes and businesses?", a: "Yes. We handle residential plumbing and light commercial plumbing for small businesses around Westchester." },
    { q: "What kinds of plumbing do you handle?", a: "Just about everything a home or small business needs: emergency repairs, water heaters, drains and sewers, leaks, fixtures, sump pumps, gas lines, and bathroom and kitchen plumbing." },
  ],
};

// ------------------------------------------------------------------
// SERVICES HUB
// ------------------------------------------------------------------
const hub = {
  slug: "services", type: "hub",
  title: "Our Plumbing Services in Westchester County, NY | Melinda's Anger Management",
  metaDesc: "Explore the full range of plumbing services we offer across Westchester County, NY — from emergency repairs and water heaters to drains, sewers, gas, and bathroom plumbing.",
  ogImg: "og-default.webp",
  h1: "Our Plumbing Services",
  intro: "Here's the full range of plumbing we handle for homes and small businesses across Westchester County. Whether it's a middle-of-the-night emergency or a planned upgrade, you'll find it below — and if you don't see exactly what you need, just call and ask.",
};

// ------------------------------------------------------------------
// ABOUT
// ------------------------------------------------------------------
const about = {
  slug: "about", type: "about",
  title: "About Melinda's Anger Management | Westchester County, NY Plumber",
  metaDesc: "Melinda's Anger Management is a locally owned, licensed plumber based in Armonk, NY, with over 15 years serving Westchester County homes and small businesses.",
  ogImg: "hero-home.webp",
  h1: "About Melinda's Anger Management",
  blocks: [
    { h2: "A local plumber you can actually count on", ps: [
      "Melinda's Anger Management is a locally owned and operated plumbing company based right here in Armonk, serving homes and small businesses across Westchester County. For over 15 years, we've helped our neighbors with everything from everyday repairs to middle-of-the-night emergencies.",
      "We're not a national franchise with a call center. When you call, you reach people who know Armonk, Bedford, Scarsdale, and the rest of the county — the older housing stock, the septic pockets, the hard winters, and the plumbing quirks that come with all of it.",
    ]},
    { h2: "How we work", ps: [
      "Our approach is simple: figure out the real problem, explain your options in plain language, and do the work correctly — without pressure or unnecessary upsells. We give you upfront pricing before we start, so you're never surprised by the bill.",
      "We show up when we say we will, keep your home clean while we work, and treat your place with respect. When something goes wrong with your plumbing, you need a local plumber who answers the phone, shows up when promised, and fixes the problem the right way. That's the whole idea behind what we do.",
    ]},
    { h2: "What we handle", ps: [
      "We take on a wide range of residential and light commercial plumbing: emergency repairs, water heaters, drain cleaning and sewer work, leak detection, sump pumps, gas lines, septic-connected plumbing, and bathroom and kitchen plumbing. We're experienced with the things Westchester homes throw at us — finished basements, older plumbing systems, and cold-weather pipe issues.",
      "Whatever the job, our goal is the same: reliable, honest, quality work that leaves your plumbing better than we found it.",
    ]},
  ],
  credentials: ["Westchester County licensed plumber", "Fully insured", "Over 15 years of experience", "Residential and light commercial", "Locally owned and operated"],
};

// ------------------------------------------------------------------
// CONTACT
// ------------------------------------------------------------------
const contact = {
  slug: "contact", type: "contact",
  title: "Contact Melinda's Anger Management | Westchester County, NY Plumber",
  metaDesc: "Contact Melinda's Anger Management for plumbing service in Westchester County, NY. Call +1 855-597-5391 for same-day and emergency help, or request a free estimate.",
  ogImg: "og-default.webp",
  h1: "Contact Us",
  intro: "Need a plumber in Westchester County? Give us a call, or request a free estimate and we'll get right back to you. For plumbing emergencies, calling is the fastest way to reach us.",
};

const pages = [homepage, hub, about, contact, ...categories, ...services];

module.exports = { categories, services, homepage, hub, about, contact, pages };
