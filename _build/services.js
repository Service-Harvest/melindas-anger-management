"use strict";
/* The 47 service pages. Section headings stay consistent within a service
 * TYPE (repair / install / diagnostic / service) per Phase 6; prose and local
 * angle are authored uniquely per page for the content ledger. */
const T = (core) => core + " in Westchester County, NY | Melinda's Anger Management";

const services = [];

// ============ DRAINAGE children ============
services.push({
  slug: "drain-cleaning-westchester-ny", canonical: "Drain Cleaning", parent: "drainage-service-westchester-ny",
  tier: 1, type: "repair", hero: { img: "hero-drain-cleaning.webp", alt: "Plumber using a motorized auger to clear a clogged kitchen drain under a sink" },
  ogImg: "hero-drain-cleaning.webp", preload: "hero-drain-cleaning.webp",
  title: T("Drain Cleaning"),
  metaDesc: "Fast, thorough drain cleaning in Westchester County, NY. We clear slow sinks, tubs, and main lines and fix the cause, not just the symptom. Same-day service available.",
  h1: "Drain Cleaning in Westchester County, NY",
  subhead: "A slow or clogged drain is one of the most common calls we get — and one of the most satisfying to fix. We clear it and tell you why it happened.",
  intro: [
    "Almost everyone deals with a clogged drain eventually. The kitchen sink that empties slower each week, the shower that leaves you standing in water, the bathroom sink that finally stops draining altogether — these are the everyday plumbing headaches we clear all the time.",
    "The difference is in how we do it. We don't just push the clog down the line and leave. We clear the drain properly and, when it's a repeat problem, help you understand what's actually causing it so it doesn't come right back.",
  ],
  sections: [
    { h2: "Signs your drain needs cleaning", blocks: [
      { p: "Drains usually warn you before they quit completely. Call while it's still a nuisance and it's a quick, inexpensive fix." },
      { checklist: [
        "Water backs up or drains slowly in a sink, tub, or shower",
        "A gurgling sound when the drain empties",
        "A bad smell rising from the drain",
        "You've been reaching for the plunger over and over",
        "Fruit flies or drain flies near a sink you rarely use",
      ]},
    ]},
    { h2: "What causes clogged drains", blocks: [
      { p: "In the kitchen it's almost always grease, oils, and food scraps that cool and harden on the pipe walls. In the bathroom it's hair and soap scum knitting together into a plug. Over the years these narrow the pipe until a single bad day finishes the job." },
      { p: "In older Westchester homes there's often a third factor: original cast-iron drain pipe with a rough, corroded interior that grabs and holds everything passing through. That's why some homes seem to clog no matter how careful the household is." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "You can try a plunger and a little hot water, but skip the chemical drain cleaner — it rarely clears a real blockage and can damage older pipes. If more than one drain is slow at the same time, stop and call us; that points to the main line, and store-bought fixes won't touch it." },
    ]},
    { h2: "How we clear your drain", blocks: [
      { p: "We match the tool to the clog. A motorized cable machine handles most routine blockages quickly. For years of grease and scale, high-pressure water jetting scours the pipe back to full diameter. And when a drain keeps clogging for no obvious reason, a camera down the line shows us whether roots or a damaged pipe are behind it." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If a clog comes back within days, if several fixtures are affected at once, or if you ever see sewage backing up into a tub or floor drain, that's beyond a plunger. Those are signs of a deeper problem, and clearing it correctly the first time saves you money and mess." },
    ]},
  ],
  faqs: [
    { q: "How much does drain cleaning cost?", a: "It depends on where the clog is and how stubborn it is, but we always give you upfront pricing after we've looked at the problem — you'll know the number before we start." },
    { q: "Why does my drain keep clogging?", a: "Repeat clogs usually mean buildup along the pipe walls, tree roots in the line, or an aging pipe with a rough interior. A camera inspection tells us which, so we can actually solve it." },
    { q: "Are chemical drain cleaners safe to use first?", a: "We don't recommend them. They often fail to clear the real blockage and can corrode older pipes and harm seals. Mechanical clearing is safer and more effective." },
    { q: "Can you clear a main line clog?", a: "Yes. When several fixtures back up at once it's usually the main line, and we have the cable and jetting equipment to clear it, plus a camera to confirm the cause." },
    { q: "Do you offer same-day drain cleaning?", a: "We offer same-day service whenever our schedule allows, and we treat active backups as a priority." },
  ],
  outbound: { url: "https://www.epa.gov/watersense", anchor: "everyday water-saving habits", lead: "Being mindful of what goes down the drain, along with the EPA's", tail: "keeps your lines flowing longer between cleanings." },
  related: { slug: "hydro-jetting-westchester-ny", anchor: "a deeper hydro jetting cleaning", lead: "For a line packed with years of grease and scale, ask us about", tail: "that scours the pipe back to full size." },
});

services.push({
  slug: "hydro-jetting-westchester-ny", canonical: "Hydro Jetting", parent: "drainage-service-westchester-ny",
  tier: 3, type: "service",
  title: T("Hydro Jetting"),
  metaDesc: "Hydro jetting service in Westchester County, NY. High-pressure water blasts years of grease, scale, and roots out of your pipes for a like-new flow. Call for details.",
  h1: "Hydro Jetting in Westchester County, NY",
  subhead: "When a cable just pokes a hole through the clog, hydro jetting scrubs the whole pipe wall clean with high-pressure water.",
  intro: [
    "Some blockages don't respond to a standard cable. A pipe coated in a decade of hardened grease, mineral scale, or fine root hair needs more than a hole punched through the middle — it needs the walls scoured clean. That's what hydro jetting does.",
    "It uses a specialized hose and nozzle to blast water through the line at high pressure, cutting through buildup and flushing it away, leaving the pipe close to its original diameter.",
  ],
  sections: [
    { h2: "What hydro jetting is", blocks: [
      { p: "Hydro jetting sends water through your drain line at very high pressure through a nozzle designed to clean in every direction. Instead of just clearing a path, it strips grease, soap, scale, and root intrusion off the full inner wall of the pipe and washes the debris downstream." },
    ]},
    { h2: "When you need it", blocks: [
      { p: "It's the right call for a line that clogs again and again, a commercial kitchen drain loaded with grease, or an older Westchester sewer line where scale and fine roots have built up over decades. If cabling clears the drain but it slows down again within weeks, jetting is usually the real fix." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We usually camera the line first to confirm it's sound enough to jet and to see what we're dealing with. Then we feed the jetting hose in, work it through the buildup, and flush the line completely. A quick second camera pass shows you the difference." },
      { outbound: true },
    ]},
    { h2: "What we watch for", blocks: [
      { p: "Jetting is powerful, so it isn't right for every pipe. A badly corroded or already-cracked line needs repair, not high pressure. That's why we look inside first — on the fragile cast-iron found in some older homes here, we choose the approach that won't cause more harm." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "A jetted line flows like new, and for homes with a history of grease or root trouble we'll suggest a sensible interval to keep it that way. It's a straightforward way to avoid the next emergency backup." },
    ]},
  ],
  faqs: [
    { q: "Is hydro jetting safe for my pipes?", a: "For sound pipes, yes. We inspect the line with a camera first, and if a pipe is too corroded or cracked to handle the pressure, we'll recommend a repair instead." },
    { q: "How is it different from snaking?", a: "A cable punches through a clog; jetting scours the entire pipe wall clean. Snaking restores flow, jetting restores the pipe to nearly full diameter." },
    { q: "Will it get rid of tree roots?", a: "It cuts through fine root intrusion and flushes it out. For larger roots or a damaged joint, we may also recommend a spot repair after a camera inspection." },
    { q: "How often should a line be jetted?", a: "Only as needed. For a home or kitchen with a grease or root history, once a year or so prevents surprise backups; most homes need it far less." },
    { q: "Do you inspect before jetting?", a: "Usually, yes. A camera pass tells us the line is safe to jet and shows both of us the before-and-after." },
  ],
  outbound: { url: "https://www.iapmo.org", anchor: "modern plumbing code standards", lead: "Proper drain maintenance is part of why", tail: "emphasize keeping lines clear and intact." },
  related: { slug: "sewer-camera-inspection-westchester-ny", anchor: "a camera inspection of the line first", lead: "Because pressure isn't right for every pipe, we often pair jetting with", tail: "to confirm the line can take it." },
});

services.push({
  slug: "sewer-line-repair-westchester-ny", canonical: "Sewer Line Repair", parent: "drainage-service-westchester-ny",
  tier: 2, type: "repair",
  title: T("Sewer Line Repair"),
  metaDesc: "Sewer line repair in Westchester County, NY. We diagnose cracks, root intrusion, and collapses with a camera and fix the line the right way. Upfront pricing. Call today.",
  h1: "Sewer Line Repair in Westchester County, NY",
  subhead: "The sewer line is the pipe you never think about until it fails. When it does, we find the exact problem and repair it with as little digging as possible.",
  intro: [
    "Your main sewer line carries everything from the house out to the street or septic tank. It's buried, out of sight, and easy to forget — right up until roots, age, or a collapse turn it into the most disruptive plumbing problem a home can have.",
    "We approach sewer trouble by finding the exact location and cause first, then repairing precisely, so you're not tearing up the whole yard to fix a problem in one spot.",
  ],
  sections: [
    { h2: "Signs of a sewer line problem", blocks: [
      { p: "Sewer trouble affects the whole house at once, which is what sets it apart from a single slow drain." },
      { checklist: [
        "Multiple drains backing up at the same time",
        "Sewage smell in the yard or lowest level of the home",
        "Gurgling toilets when you run the washer or a sink",
        "Patches of extra-green or soggy lawn over the line",
        "Backups that return no matter how often you clear them",
      ]},
    ]},
    { h2: "What causes sewer lines to fail", blocks: [
      { p: "Around here, tree roots are the leading cause. Mature oaks and maples send roots toward the moisture at an aging pipe joint, then grow into a mat that catches waste and eventually cracks the pipe. Age is the other big one — many older Westchester homes still have clay or cast-iron sewer lines that corrode, sag, or separate at the joints over decades." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "Stop running water to avoid making a backup worse, and don't keep pouring chemicals down the line. Note whether it's one drain or several — if the whole house is affected, tell us that, because it helps us come prepared for a main-line problem." },
    ]},
    { h2: "How we repair a sewer line", blocks: [
      { p: "We start with a camera inspection to see the exact break, root mass, or collapse and how deep it is. That tells us whether the fix is clearing and jetting the roots, a targeted spot repair at one joint, or replacing a section. We aim for the least-invasive repair that actually solves the problem, and we explain your options with upfront pricing before any digging." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A sewer line is not a DIY repair — get it wrong and you're dealing with contamination and a much bigger bill. The moment you suspect a main-line problem, especially recurring whole-house backups, it's time to call so we can inspect before it becomes a full backup into the house." },
    ]},
  ],
  faqs: [
    { q: "How do you find the problem without digging?", a: "We run a camera down the line to see the exact location, depth, and cause. That's what lets us repair precisely instead of excavating the whole yard." },
    { q: "Is it roots or a collapsed pipe?", a: "The camera tells us. Roots show as a mass at a joint; a collapse or crack shows as a break in the pipe. The cause decides the repair." },
    { q: "Can a sewer line be fixed without replacing the whole thing?", a: "Often, yes. Many problems are at a single joint or section and can be spot-repaired. We only recommend replacing what actually needs it." },
    { q: "Why do sewer lines fail so often in this area?", a: "Two reasons: lots of mature trees sending roots into the lines, and older homes with clay or cast-iron pipe that's reached the end of its life." },
    { q: "Will you give me a price before starting?", a: "Yes. After the camera inspection we explain what we found and give you upfront pricing on the options before any work begins." },
  ],
  outbound: { url: "https://www.epa.gov/septic", anchor: "how home wastewater systems work", lead: "For homes on septic, the sewer line ties directly into the tank — the EPA explains", tail: "and why keeping the line intact matters." },
  related: { slug: "sewer-camera-inspection-westchester-ny", anchor: "pinpointing the break with a sewer camera", lead: "Every sewer repair we do starts with", tail: "so we fix the right spot." },
});

services.push({
  slug: "sewer-camera-inspection-westchester-ny", canonical: "Sewer Camera Inspection", parent: "drainage-service-westchester-ny",
  tier: 3, type: "diagnostic",
  title: T("Sewer Camera Inspection"),
  metaDesc: "Sewer camera inspection in Westchester County, NY. We send a camera down your line to find the exact cause of backups before any digging. Great for home buyers too. Call us.",
  h1: "Sewer Camera Inspection in Westchester County, NY",
  subhead: "Instead of guessing what's wrong inside a buried pipe, we look. A camera inspection shows the exact problem, so the repair is precise.",
  intro: [
    "The smartest sewer repair starts with actually seeing the problem. A camera inspection takes the guesswork out — we feed a waterproof camera down the line and watch a live view of the inside of your pipe on a screen.",
    "It's the difference between digging up a yard hoping to find the issue and knowing exactly where and what it is before the first shovel goes in.",
  ],
  sections: [
    { h2: "What a camera inspection shows", blocks: [
      { p: "The camera reveals the real condition of the line: root intrusion at a joint, a crack or collapse, a sag that holds water, grease and scale buildup, or an object stuck in the pipe. We can also locate the depth and position of a problem from the surface, which guides any repair." },
    ]},
    { h2: "When you need one", blocks: [
      { p: "It's the right first step for recurring backups, before a sewer repair, and after clearing a stubborn main-line clog to confirm the cause. It's also one of the best things a home buyer in Westchester can do — an older home's sewer line is expensive to replace, and an inspection before closing can save a nasty surprise." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We access the line through a cleanout or a removed fixture, feed the camera through, and walk you through what we're seeing on the monitor as we go. You see the same picture we do. If we find a problem, we mark its location and depth so any repair is targeted." },
      { outbound: true },
    ]},
    { h2: "What we look for locally", blocks: [
      { p: "In Westchester we're especially watching for root intrusion from mature trees and the wear typical of old clay and cast-iron lines. Knowing what's normal for the housing stock here means we can tell you whether what we're seeing needs action now or just monitoring." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "After the inspection you get a clear explanation of the line's condition and, if anything needs attention, honest options with upfront pricing. If everything looks good, that's exactly what we'll tell you — no upsell." },
    ]},
  ],
  faqs: [
    { q: "Should I get a sewer inspection before buying a home?", a: "For an older Westchester home, absolutely. A sewer line is costly to replace, and a quick inspection before closing tells you its true condition." },
    { q: "Can the camera find exactly where the problem is?", a: "Yes. We can locate the position and depth of an issue from the surface, so any repair is precise rather than exploratory." },
    { q: "Does an inspection require digging?", a: "No. We access the line through an existing cleanout or fixture opening — the camera does the looking, no excavation needed." },
    { q: "Will you show me what you find?", a: "Yes, you watch the live view with us and we explain it as we go. You see exactly what we see." },
    { q: "What if the line is fine?", a: "Then we'll tell you it's fine. An honest all-clear is a perfectly good outcome, and often a relief." },
  ],
  outbound: { url: "https://www.nachi.org", anchor: "professional home-inspection standards", lead: "A sewer scope complements a standard home inspection — the resources at", tail: "explain what a thorough inspection should cover." },
  related: { slug: "sewer-line-repair-westchester-ny", anchor: "a precise sewer line repair", lead: "When the camera does find a problem, it sets up", tail: "aimed right at the spot that needs it." },
});

services.push({
  slug: "grease-trap-cleaning-westchester-ny", canonical: "Grease Trap Cleaning", parent: "drainage-service-westchester-ny",
  tier: 3, type: "service",
  title: T("Grease Trap Cleaning"),
  metaDesc: "Grease trap cleaning for Westchester County, NY restaurants and small kitchens. Keep drains flowing and stay compliant with regular, reliable service. Call to schedule.",
  h1: "Grease Trap Cleaning in Westchester County, NY",
  subhead: "For a small restaurant or commercial kitchen, a neglected grease trap means backups, smells, and code trouble. We keep yours clean and flowing.",
  intro: [
    "Any kitchen that produces grease needs a working grease trap, and a grease trap only works if it's cleaned on a regular schedule. Let it fill and the grease pushes into your drain lines, and suddenly a busy service night turns into a backed-up sink and a shutdown.",
    "We handle grease trap cleaning for small restaurants, cafés, and other light-commercial kitchens around Westchester, keeping the trap doing its job and your drains clear.",
  ],
  sections: [
    { h2: "What grease trap cleaning involves", blocks: [
      { p: "A grease trap catches fats, oils, and grease before they reach the sewer. Over time it fills with a hardened layer on top and solids on the bottom. Cleaning means removing that buildup, checking the trap's condition, and confirming the lines in and out are flowing freely." },
    ]},
    { h2: "When you need it", blocks: [
      { p: "On a regular schedule based on your kitchen's volume — not when it's already backing up. Signs you're overdue include slow kitchen drains, a grease smell, or visible grease near the trap. A busy kitchen may need service monthly; a smaller one, less often." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We clean out the accumulated grease and solids, inspect the trap and its baffles, and make sure the connected drain lines are clear. If we spot a line already loaded with grease, we can jet it while we're there so you start fresh." },
      { outbound: true },
    ]},
    { h2: "Staying ahead of problems", blocks: [
      { p: "Regular service is far cheaper than an emergency backup during a dinner rush, and it keeps you on the right side of local requirements. Simple habits help too — scraping plates and wiping pans before washing keeps grease out of the trap in the first place." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "We'll help you settle on a cleaning interval that fits your kitchen's real volume, so it becomes a scheduled routine you don't have to think about rather than a crisis you react to." },
    ]},
  ],
  faqs: [
    { q: "How often does a grease trap need cleaning?", a: "It depends on your kitchen's volume. A busy restaurant may need monthly service; a small café less often. We'll help you set the right interval." },
    { q: "What happens if I skip it?", a: "Grease overflows into your drain lines and causes backups, odors, and possible code violations — usually at the worst possible time during service." },
    { q: "Can you clean the drain lines too?", a: "Yes. If the lines are already greased up, we can hydro jet them while we service the trap so everything flows freely." },
    { q: "Do you work around my business hours?", a: "We'll schedule service to disrupt your kitchen as little as possible, including off-peak times where we can." },
    { q: "Is this only for big restaurants?", a: "Not at all. We serve small kitchens, cafés, and other light-commercial spaces, not just large restaurants." },
  ],
  outbound: { url: "https://www.epa.gov", anchor: "keeping fats and oils out of the sewer", lead: "Grease is one of the biggest causes of sewer blockages — the EPA's guidance on", tail: "explains why traps matter for the whole system." },
  related: { slug: "hydro-jetting-westchester-ny", anchor: "jetting a grease-loaded drain line", lead: "For lines already coated in grease, we pair trap service with", tail: "to get them fully clear." },
});

// ============ SEPTIC child ============
services.push({
  slug: "septic-tank-service-westchester-ny", canonical: "Septic Tank Service", parent: "septic-system-service-westchester-ny",
  tier: 3, type: "service",
  title: T("Septic Tank Service"),
  metaDesc: "Septic tank service for Westchester County, NY homes. We handle the plumbing side of your septic tank and coordinate pumping to keep the whole system healthy. Call us.",
  h1: "Septic Tank Service in Westchester County, NY",
  subhead: "A healthy septic tank is the heart of a home not on municipal sewer. We handle the plumbing side and help you keep it on a sensible schedule.",
  intro: [
    "If your Westchester home runs on septic, the tank quietly does a big job every day — separating and treating everything that leaves the house. Ignore it and the whole system suffers; look after it and it lasts for decades.",
    "We handle the plumbing connected to your septic tank and help coordinate the pumping and care that keeps it working the way it should.",
  ],
  sections: [
    { h2: "What septic tank service covers", blocks: [
      { p: "On the plumbing side, service means making sure the lines feeding the tank are clear and sound, checking for signs of trouble at the house end, and coordinating tank pumping when it's due. A tank that's never pumped fills with solids that eventually clog the system and the drain field." },
    ]},
    { h2: "When your tank needs attention", blocks: [
      { p: "Slow drains throughout the house, gurgling, sewage smells, or soggy ground over the tank all say the system needs service. Most tanks also need pumping every three to five years depending on size and household — don't wait for symptoms if you're overdue." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "When you call, we confirm whether the issue is a house-side plumbing problem or something at the tank, using a camera on the line if needed. We handle the plumbing repairs and coordinate pumping with the right service, so you have one point of contact instead of juggling several." },
      { outbound: true },
    ]},
    { h2: "Local factors that matter", blocks: [
      { p: "Heavy clay and rocky soil are common in this part of Westchester, and both make a drain field work harder. Cold winters can also slow the bacteria a septic tank relies on. Knowing the local ground helps us give advice that actually fits your property." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "We'll help you land on a pumping and inspection schedule matched to your tank size and household, so septic care becomes routine rather than an emergency you didn't see coming." },
    ]},
  ],
  faqs: [
    { q: "How often should the tank be pumped?", a: "Typically every three to five years, depending on tank size and how many people live in the home. We'll help you pin down the right interval." },
    { q: "Do you pump the tank yourselves?", a: "We handle the plumbing side and coordinate pumping with the right service, so you get clear guidance and a single point of contact." },
    { q: "What are the warning signs of a full tank?", a: "Slow drains across the house, gurgling, sewage odors, and soggy or extra-green grass over the tank or field." },
    { q: "What shouldn't go into a septic tank?", a: "Grease, wipes, paper towels, harsh chemicals, and anything that isn't waste or toilet paper — they clog the system or kill the helpful bacteria." },
    { q: "Can slow drains mean a tank problem?", a: "Sometimes. We check the house-side plumbing first and can camera the line to tell whether it's a simple clog or something at the tank." },
  ],
  outbound: { url: "https://www.epa.gov/septic/how-your-septic-system-works", anchor: "how a septic system treats wastewater", lead: "Understanding", tail: "makes it much easier to care for your tank — the EPA lays it out clearly." },
  related: { slug: "sewer-camera-inspection-westchester-ny", anchor: "a camera check of the septic line", lead: "To tell a house-side clog from a tank issue, we can run", tail: "before recommending anything." },
});

// ============ GASFITTER children ============
services.push({
  slug: "gas-line-repair-westchester-ny", canonical: "Gas Line Repair", parent: "gasfitter-westchester-ny",
  tier: 2, type: "repair",
  title: T("Gas Line Repair"),
  metaDesc: "Gas line repair in Westchester County, NY by a licensed gasfitter. Safe diagnosis and repair of leaks and damaged lines, leak-tested before we finish. Call right away.",
  h1: "Gas Line Repair in Westchester County, NY",
  subhead: "A gas line problem is a safety issue first. We diagnose and repair gas lines carefully, and we always test before we call it done.",
  intro: [
    "A gas leak is not something to wait on. Whether it's a faint smell near the boiler, a connection that's aged out, or a line damaged during other work, gas line repair has to be handled with care and by someone licensed to do it.",
    "We repair residential gas lines the right way — correct materials, proper connections, and a pressure test to confirm the fix before gas flows again.",
  ],
  sections: [
    { h2: "Signs you need gas line repair", blocks: [
      { p: "Trust your senses with gas. If you notice any of these, leave the house and call from outside:" },
      { checklist: [
        "A rotten-egg or sulfur smell near a line or appliance",
        "A hissing or whistling sound near a gas connection",
        "A pilot light that keeps going out",
        "Unusually high gas bills with no change in use",
        "Dead vegetation over a buried gas line outdoors",
      ]},
    ]},
    { h2: "What causes gas line problems", blocks: [
      { p: "Older Westchester homes often have aging black-iron gas piping and connections that were added onto over the years, and both are common failure points. Corrosion, a loosened fitting, physical damage from other work, or an appliance connection that's simply worn out are the usual culprits." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "If you smell gas, don't flip switches, light anything, or use your phone indoors. Get everyone outside, shut off the supply at the meter if you can do so safely, call your gas utility, and then call us. Safety comes before the repair, every time." },
    ]},
    { h2: "How we repair a gas line", blocks: [
      { p: "We isolate and shut off the affected line, locate the exact problem, and make the repair with the correct pipe and fittings for the job. Before restoring service we pressure-test the line to confirm there are no leaks. If we find a problem outside our scope, we tell you honestly rather than improvising." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "Always, for gas. This is one area where there's no safe DIY version — the risk isn't worth it. Any suspected gas leak or damaged line should go straight to a licensed gasfitter." },
    ]},
  ],
  faqs: [
    { q: "What do I do if I smell gas right now?", a: "Leave the house without flipping switches or lighting anything, call your gas utility and us from outside, and don't go back in until it's cleared." },
    { q: "Do you test the line after repairing it?", a: "Yes, every time. We pressure-test the connection to confirm there are no leaks before restoring service." },
    { q: "Can old gas piping be repaired or does it need replacing?", a: "It depends on the condition. Some issues are a single fitting; aging, corroded piping may need a section replaced. We'll tell you which after we look." },
    { q: "Is gas line work something I can do myself?", a: "No. Gas work carries serious safety and code requirements and should only be done by a licensed gasfitter." },
    { q: "How fast can you respond to a gas issue?", a: "We treat suspected gas problems as a priority and respond as quickly as we can — after you've contacted your gas utility for the immediate safety step." },
  ],
  outbound: { url: "https://www.cdc.gov/carbon-monoxide/about/", anchor: "carbon monoxide risks from gas appliances", lead: "A failing gas appliance can release carbon monoxide, so the CDC's information on", tail: "is worth knowing, along with keeping detectors on every floor." },
  related: { slug: "boiler-installation-westchester-ny", anchor: "replacing an aging gas boiler", lead: "If a repair keeps chasing the same old equipment, we can talk about", tail: "for a cleaner long-term fix." },
});

services.push({
  slug: "gas-water-heater-installation-westchester-ny", canonical: "Gas Water Heater Installation", parent: "gasfitter-westchester-ny",
  tier: 3, type: "install",
  title: T("Gas Water Heater Installation"),
  metaDesc: "Gas water heater installation in Westchester County, NY. Licensed gasfitter installs your new gas water heater with proper venting and connections. Same-day when possible.",
  h1: "Gas Water Heater Installation in Westchester County, NY",
  subhead: "A gas water heater has to be installed with proper venting and connections — done right, it gives you dependable hot water for years.",
  intro: [
    "When a gas water heater reaches the end of its life, replacing it is not just a matter of swapping the tank. The gas connection and venting have to be done correctly, because a mistake there is a real safety issue.",
    "As a licensed gasfitter, we install gas water heaters properly — the right connections, correct venting, and testing before we leave.",
  ],
  sections: [
    { h2: "When to consider a new gas water heater", blocks: [
      { p: "If your water heater is more than about ten to twelve years old, running out of hot water sooner than it used to, making rumbling noises, or showing rust or moisture at the base, it's near the end. Replacing it before it fails saves you a cold-shower morning and possible water damage." },
    ]},
    { h2: "Choosing the right unit", blocks: [
      { p: "The right size depends on your household's hot-water demand — too small and you run out, too large and you waste energy heating water you don't use. We help you match capacity and efficiency to how your home actually uses hot water, and we'll mention whether a tankless option makes sense for you." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We safely disconnect and remove the old unit, set the new heater, and make the gas, water, and venting connections to code. We check the venting carefully — proper exhaust is critical on a gas unit — then test everything and confirm you have hot water before we go." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Price depends on the unit you choose, whether the existing connections and venting can be reused, and any code updates the swap triggers. We give you upfront pricing after seeing the setup, so there are no surprises." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Flushing the tank periodically to clear sediment — especially helpful with the harder water some outer-Westchester homes have — and checking the venting and connections now and then will get you the full life out of the unit." },
    ]},
  ],
  faqs: [
    { q: "How long does a gas water heater installation take?", a: "Most straightforward swaps are a same-day job. We'll give you a clear timeline when we see your setup." },
    { q: "What size water heater do I need?", a: "It depends on your household's hot-water demand. We'll help you size it so you don't run out or overspend on capacity you won't use." },
    { q: "Do you handle the venting and gas connection?", a: "Yes — as a licensed gasfitter, we make the gas and venting connections to code and test them before finishing." },
    { q: "Should I consider tankless instead?", a: "Maybe. Tankless saves space and energy but costs more upfront. We'll lay out the trade-offs for your home honestly." },
    { q: "Why does my water heater rumble?", a: "Usually sediment built up in the tank. Flushing helps, but on an older unit it can be a sign it's near the end of its life." },
  ],
  outbound: { url: "https://www.energy.gov/energysaver/water-heating", anchor: "water heater efficiency basics", lead: "The Department of Energy's overview of", tail: "is a good place to compare your options before you buy." },
  related: { slug: "water-heater-installation-westchester-ny", anchor: "our full water heater installation service", lead: "For all water heater types, not just gas, see", tail: "and we'll help you choose." },
});

services.push({
  slug: "boiler-installation-westchester-ny", canonical: "Boiler Installation", parent: "gasfitter-westchester-ny",
  tier: 3, type: "install",
  title: T("Boiler Installation"),
  metaDesc: "Boiler installation in Westchester County, NY. A reliable boiler keeps your home warm through cold winters. Licensed, careful installation with upfront pricing. Call us.",
  h1: "Boiler Installation in Westchester County, NY",
  subhead: "In a Westchester winter, the boiler earns its keep. When it's time to replace an old one, we install a reliable unit that'll carry you through the cold.",
  intro: [
    "Plenty of older homes in this area heat with a boiler, and when one that's decades old finally gives out, it usually does it on the coldest week of the year. Replacing an aging boiler before it fails means steady heat and hot water when you need them most.",
    "We handle boiler replacement with the care the job deserves — correct gas and water connections, proper setup, and testing before we call it done.",
  ],
  sections: [
    { h2: "When to consider a new boiler", blocks: [
      { p: "A boiler pushing fifteen to twenty years, needing repeated repairs, heating unevenly, or driving up your fuel bills is telling you it's near the end. Replacing it on your schedule is far better than an emergency swap in January when you have no heat." },
    ]},
    { h2: "Choosing the right boiler", blocks: [
      { p: "The right unit is sized to your home and how it's used — an oversized boiler short-cycles and wastes fuel, an undersized one struggles on the coldest days. We help you match capacity and efficiency to your home so you get reliable, economical heat." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We remove the old boiler, set the new unit, and make the gas, water, and venting connections properly. We test the system under real operation and confirm it's heating correctly before we leave, so you're not discovering a problem on the first cold night." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Boiler cost depends on the unit's size and efficiency, the condition of your existing connections and venting, and any updates the installation requires. We provide upfront pricing after assessing your setup." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "An annual check before heating season keeps a boiler safe and efficient and catches small issues before they leave you cold. Keep the area around it clear and pay attention to any change in how it runs." },
    ]},
  ],
  faqs: [
    { q: "How long does a boiler installation take?", a: "A boiler replacement usually takes longer than a water heater swap — often a full day or more depending on the setup. We'll give you a clear timeline upfront." },
    { q: "How do I know it's time to replace my boiler?", a: "Age (fifteen-plus years), repeated repairs, uneven heat, and rising fuel bills are the main signs. Replacing before failure beats an emergency in mid-winter." },
    { q: "Can you size the boiler for my home?", a: "Yes. We match the unit to your home's heating needs so it runs efficiently rather than short-cycling or struggling." },
    { q: "Do you handle the gas and venting?", a: "Yes — as a licensed gasfitter we make those connections to code and test the system before finishing." },
    { q: "Should I service the boiler every year?", a: "We recommend an annual check before heating season. It keeps the unit safe and efficient and catches small problems early." },
  ],
  outbound: { url: "https://www.energystar.gov", anchor: "high-efficiency heating equipment", lead: "If efficiency matters to you, ENERGY STAR's ratings for", tail: "help you compare units before deciding." },
  related: { slug: "gas-line-repair-westchester-ny", anchor: "safe gas line repair for your heating equipment", lead: "A boiler is only as safe as its gas supply, which is why we also handle", tail: "on the same visit if needed." },
});

// ============ BATHROOM REMODELER children ============
services.push({
  slug: "bathroom-plumbing-remodeling-westchester-ny", canonical: "Bathroom Plumbing Remodeling", parent: "bathroom-remodeler-westchester-ny",
  tier: 2, type: "install",
  title: T("Bathroom Plumbing Remodeling"),
  metaDesc: "Bathroom plumbing remodeling in Westchester County, NY. We update supply and drain lines and set fixtures cleanly so your remodeled bathroom works as well as it looks.",
  h1: "Bathroom Plumbing Remodeling in Westchester County, NY",
  subhead: "The prettiest bathroom in the world fails fast on bad plumbing. We handle the pipes and fixtures so your remodel holds up for the long run.",
  intro: [
    "A bathroom remodel is exciting, but the part that decides whether it lasts happens behind the walls. Updating old supply and drain lines while everything is open is the smartest move you can make during a remodel.",
    "We handle the plumbing side of bathroom projects around Westchester — relocating and updating lines, and installing fixtures so the finished room is as reliable as it is good-looking.",
  ],
  sections: [
    { h2: "When to consider updating the plumbing", blocks: [
      { p: "If you're already opening walls, it's the moment to address old galvanized supply pipe, undersized drains, and dated shut-off valves. Doing it during the remodel costs a fraction of what it would to go back in later, and it prevents the leaks that ruin fresh finishes." },
    ]},
    { h2: "Planning the layout", blocks: [
      { p: "Moving a toilet, sink, or shower is possible but depends on the existing drain routing. We look at what's behind the walls and under the floor and tell you honestly what's practical and what would be a major undertaking, so your design decisions are grounded in reality." },
    ]},
    { h2: "Our remodeling process", blocks: [
      { p: "We coordinate with your schedule and any other trades, update the supply and drain lines where needed, and set each new fixture level and properly sealed. We test everything under real use before finishing, and we keep the work area clean throughout — it's your home, not a job site." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "The plumbing portion depends on how much line needs updating, whether fixtures are moving, and what the walls reveal once they're open. We give upfront pricing and flag anything unexpected before charging ahead." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "Once it's done, staying ahead of small issues — refreshing caulk, fixing a drip or running toilet early — protects all that work. A well-plumbed bathroom should be quietly reliable for many years." },
    ]},
  ],
  faqs: [
    { q: "Do you do the whole remodel?", a: "We handle the plumbing — supply, drains, and fixtures — and coordinate smoothly with your contractor or tile installer on the rest." },
    { q: "Is it worth updating pipes during the remodel?", a: "Yes, especially in older homes with galvanized pipe. Doing it while walls are open is far cheaper than returning later, and it prevents future leaks." },
    { q: "Can I move the shower or toilet?", a: "Often, depending on the drain layout. We'll assess what's behind the walls and tell you what's realistic before you commit to a design." },
    { q: "How long does the plumbing part take?", a: "It varies with scope. A fixture refresh is quick; a full re-plumb takes longer. We give you a clear timeline upfront." },
    { q: "Will you keep my home clean?", a: "Yes. Clean, respectful work is a point of pride — we protect the space and tidy up when we're done." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/bathroom", anchor: "efficient bathroom fixtures", lead: "When picking new fixtures, the EPA's guide to", tail: "helps you save water without losing performance." },
  related: { slug: "shower-installation-westchester-ny", anchor: "a properly plumbed new shower", lead: "A remodel often centers on", tail: "and we handle that end to end." },
});

services.push({
  slug: "toilet-installation-westchester-ny", canonical: "Toilet Installation", parent: "bathroom-remodeler-westchester-ny",
  tier: 3, type: "install",
  title: T("Toilet Installation"),
  metaDesc: "Toilet installation in Westchester County, NY. We set your new toilet level, sealed, and leak-free — including efficient models that cut water use. Call to schedule.",
  h1: "Toilet Installation in Westchester County, NY",
  subhead: "A new toilet set correctly is quiet, efficient, and leak-free for years. Set poorly, it rocks, runs, and leaks. We do it right.",
  intro: [
    "Swapping a toilet looks simple until the wax seal leaks, the base rocks, or the tank won't stop running. Getting it level, sealed, and connected correctly is what separates a five-minute annoyance from a decade of trouble-free use.",
    "We install new toilets cleanly and correctly, whether it's a single replacement or part of a larger bathroom update.",
  ],
  sections: [
    { h2: "When to consider a new toilet", blocks: [
      { p: "Constant running, repeated clogs, cracks, a wobbly base, or an old water-guzzling model are all good reasons to replace rather than keep repairing. Newer efficient toilets use far less water per flush, which adds up on your bill over the year." },
    ]},
    { h2: "Choosing the right toilet", blocks: [
      { p: "Comfort height, bowl shape, and flush efficiency are the main choices. We'll help you pick a model that fits the space and flushes well — the cheapest efficient toilets sometimes need two flushes, which defeats the purpose, so the model matters." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We remove the old toilet, clean and inspect the flange, set a fresh wax seal, and secure the new toilet level so it doesn't rock. We connect the supply, check the fill and flush, and confirm there are no leaks at the base or tank before we finish." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the toilet you choose and whether the flange or shut-off valve needs attention. We give you upfront pricing after a quick look, so you know the full number before we start." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Don't use the bowl as a trash can, address a running or rocking toilet promptly, and replace worn tank parts before they cause a leak. A well-set toilet needs very little attention." },
    ]},
  ],
  faqs: [
    { q: "How long does it take to install a toilet?", a: "A straightforward replacement is usually well under an hour. If the flange or valve needs work, a bit longer — we'll tell you upfront." },
    { q: "Are efficient toilets worth it?", a: "Yes, if you choose a good model. They cut water use noticeably; we steer you away from cheap ones that need double flushing." },
    { q: "Why does my toilet rock?", a: "Usually it wasn't set level or the flange is worn. A rocking toilet breaks the seal and leaks, so it's worth fixing properly." },
    { q: "Can you replace the shut-off valve too?", a: "Yes. If the old valve is corroded or leaking, we can replace it while we're installing the toilet." },
    { q: "My toilet keeps running — new toilet or repair?", a: "Often it's just worn tank parts we can replace. If the toilet is old or cracked, replacement may make more sense. We'll tell you honestly." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/residential-toilets", anchor: "high-efficiency WaterSense toilets", lead: "The EPA's information on", tail: "shows how much water the right model can save." },
  related: { slug: "toilet-repair-westchester-ny", anchor: "a straightforward toilet repair", lead: "If the toilet isn't ready to replace, sometimes all it needs is", tail: "which we're glad to do instead." },
});

services.push({
  slug: "shower-installation-westchester-ny", canonical: "Shower Installation", parent: "bathroom-remodeler-westchester-ny",
  tier: 3, type: "install",
  title: T("Shower Installation"),
  metaDesc: "Shower installation in Westchester County, NY. We handle the valves, drains, and connections behind a new shower so it runs leak-free with steady pressure. Call us.",
  h1: "Shower Installation in Westchester County, NY",
  subhead: "A great shower is all in the plumbing you don't see — the valve, the drain, the connections. We get that part right.",
  intro: [
    "Whether you're replacing a tired old shower or building a new one in a remodel, the plumbing behind it decides how it performs: steady temperature, good pressure, and no hidden leaks that show up as damage later.",
    "We handle the plumbing side of shower installation — the valve, the drain, and the water connections — so the finished shower works exactly as it should.",
  ],
  sections: [
    { h2: "When to consider a new shower", blocks: [
      { p: "Persistent leaks, a valve that can't hold a temperature, low pressure, or a dated unit that's part of a remodel are all good reasons to install fresh. If you're opening the wall anyway, it's the ideal time to update the plumbing behind it." },
    ]},
    { h2: "Choosing the right setup", blocks: [
      { p: "The valve is the heart of the shower. A quality pressure-balancing or thermostatic valve keeps the temperature steady when someone flushes elsewhere in the house. We'll help you choose a setup that matches your fixtures and your home's water pressure." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We set the valve and rough plumbing, install the drain correctly so it doesn't leak into the floor, and make the connections cleanly. We test for proper temperature control, pressure, and drainage, and confirm there are no leaks before the walls close up." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the valve and fixtures you choose, whether we're reusing existing plumbing, and what condition the lines behind the wall are in. We provide upfront pricing after assessing the job." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Reseal grout and caulk as they age, clean the showerhead if minerals build up, and deal with a dripping valve early. Good plumbing plus a little upkeep means a shower that stays reliable for years." },
    ]},
  ],
  faqs: [
    { q: "Do you install the tile and enclosure too?", a: "We handle the plumbing — valve, drain, and connections. We coordinate with your tile or enclosure installer on the finish work." },
    { q: "Why does my shower temperature swing?", a: "Usually an old valve that can't balance pressure. A modern pressure-balancing or thermostatic valve fixes that; we'll recommend the right one." },
    { q: "Can you fix low shower pressure?", a: "Often, yes — it can be the valve, the showerhead, or a supply issue. We diagnose the real cause rather than guessing." },
    { q: "How long does shower plumbing take?", a: "It depends on the scope and whether we're reworking the rough plumbing. We give you a clear timeline upfront." },
    { q: "Can you make sure it won't leak into the floor?", a: "Yes. Proper drain installation and leak testing before the walls close are exactly how we prevent the hidden leaks that cause damage." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/showerheads", anchor: "efficient showerheads", lead: "For water and energy savings, the EPA's guide to", tail: "is a helpful reference when choosing fixtures." },
  related: { slug: "shower-valve-replacement-westchester-ny", anchor: "swapping just the shower valve", lead: "If the shower itself is fine but the temperature wanders, you may only need", tail: "rather than a full install." },
});

services.push({
  slug: "bathtub-installation-westchester-ny", canonical: "Bathtub Installation", parent: "bathroom-remodeler-westchester-ny",
  tier: 3, type: "install",
  title: T("Bathtub Installation"),
  metaDesc: "Bathtub installation in Westchester County, NY. From soaking tubs to standard replacements, we handle the drain and supply connections cleanly and leak-free. Call us.",
  h1: "Bathtub Installation in Westchester County, NY",
  subhead: "A new tub is a big upgrade to a bathroom — and its drain and overflow have to be plumbed right to avoid leaks you won't see until they've done damage.",
  intro: [
    "Installing a bathtub is more involved than it looks. The drain, overflow, and supply connections all have to be right, because a tub leak often hides under the floor and shows up as a stain on a ceiling below.",
    "We handle the plumbing for tub installations of all kinds — from a standard replacement to a deep soaking tub — so your new tub is solid and leak-free.",
  ],
  sections: [
    { h2: "When to consider a new tub", blocks: [
      { p: "Cracks, chips, persistent leaks, or an old tub that's part of a bathroom refresh are the usual reasons. If you're after a deeper soaking tub or a different footprint, we'll tell you what the existing plumbing can and can't accommodate." },
    ]},
    { h2: "Choosing the right tub", blocks: [
      { p: "Tub size, material, and drain location all matter. A heavy soaking tub may need extra support and can affect your hot-water demand. We help you weigh the options against your space, your plumbing, and how you'll actually use it." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We remove the old tub, prepare the space, and set the new one properly supported and level. We connect the drain, overflow, and supply lines carefully and test thoroughly for leaks before anything is closed in — the step that prevents hidden water damage." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the tub, whether the drain location changes, and the condition of the existing plumbing. We provide upfront pricing after seeing the setup." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "Keep the caulk line sealed, address a slow tub drain early, and watch for any staining below the bathroom — the earliest sign of a tub leak. Caught early, it's a minor fix." },
    ]},
  ],
  faqs: [
    { q: "Can you install a deep soaking tub?", a: "Yes, though a heavy soaking tub may need extra floor support and more hot water. We'll confirm your setup can handle it before you buy." },
    { q: "How do you prevent tub leaks?", a: "By connecting the drain and overflow correctly and leak-testing before the tub is closed in. Hidden leaks are exactly what that testing prevents." },
    { q: "Can I switch from a tub to a walk-in shower?", a: "Often, yes, depending on the drain and space. We'll assess the plumbing and tell you what's practical." },
    { q: "How long does a tub installation take?", a: "It varies with the tub and whether the drain moves. We give you a clear timeline upfront." },
    { q: "Will a big tub affect my hot water?", a: "It can — a large soaking tub draws a lot of hot water. We'll let you know if your water heater is up to it." },
  ],
  outbound: { url: "https://www.epa.gov/watersense", anchor: "smart water use at home", lead: "A big tub uses plenty of water, so pairing it with the EPA's", tail: "advice elsewhere in the home keeps your usage balanced." },
  related: { slug: "bathroom-plumbing-remodeling-westchester-ny", anchor: "a full bathroom plumbing update", lead: "A new tub often comes as part of", tail: "which we can handle together." },
});

services.push({
  slug: "shower-valve-replacement-westchester-ny", canonical: "Shower Valve Replacement", parent: "bathroom-remodeler-westchester-ny",
  tier: 3, type: "repair",
  title: T("Shower Valve Replacement"),
  metaDesc: "Shower valve replacement in Westchester County, NY. Fix temperature swings, drips, and hard-to-turn handles with a new pressure-balancing valve. Call for upfront pricing.",
  h1: "Shower Valve Replacement in Westchester County, NY",
  subhead: "If your shower runs hot when someone flushes, or the handle drips and sticks, a new valve fixes it — no full remodel required.",
  intro: [
    "The shower valve is the part that mixes hot and cold and holds your temperature steady. When it wears out, you get the classic problems: a scalding surprise when a toilet flushes, a handle that drips, or one that's hard to turn.",
    "Replacing the valve solves all of that without redoing the whole shower — a targeted fix that makes a daily difference.",
  ],
  sections: [
    { h2: "Signs your shower valve needs replacing", blocks: [
      { p: "A few clear symptoms point straight at the valve:" },
      { checklist: [
        "The temperature jumps when another fixture is used",
        "The handle drips even when fully off",
        "It's hard to turn or won't hold a setting",
        "You can't get the water hot or cold enough",
        "There's a leak behind the wall near the valve",
      ]},
    ]},
    { h2: "What causes valve failure", blocks: [
      { p: "Valves wear out from years of use, and mineral buildup speeds it along — the harder well water in some outer-Westchester homes is tough on the internal parts. Older valves also simply lack the pressure-balancing that keeps modern showers from swinging temperature." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "You can try cleaning the handle and trim, but a valve that swings temperature or leaks behind the wall needs replacement, not a tweak. Note when it started and what triggers the temperature swing — it helps us confirm the diagnosis quickly." },
    ]},
    { h2: "How we replace the valve", blocks: [
      { p: "We access the valve, shut off the water, and remove the old unit. We install a new pressure-balancing or thermostatic valve, connect it properly, and test that the temperature stays steady when other fixtures run. We confirm there are no leaks before closing up." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A valve behind a finished wall isn't a beginner job — a mistake means water in the wall. If your shower swings temperature or drips at the handle, it's worth having it done properly the first time." },
    ]},
  ],
  faqs: [
    { q: "Do you have to tear out the wall?", a: "Not always — many valves can be reached through the existing access. We'll tell you what your setup requires before starting." },
    { q: "Will a new valve stop the temperature swings?", a: "Yes. A pressure-balancing or thermostatic valve is designed to hold temperature steady when other fixtures run." },
    { q: "Why did my valve wear out?", a: "Years of use plus mineral buildup from hard water. It's a normal wear item, especially in homes with harder well water." },
    { q: "Can you match my existing shower trim?", a: "Often, yes. We'll help you choose a valve compatible with your trim or advise if the trim also needs updating." },
    { q: "How long does it take?", a: "Usually a couple of hours depending on access. We'll confirm when we see the setup." },
  ],
  outbound: { url: "https://www.iapmo.org", anchor: "plumbing standards for safe water temperature", lead: "Pressure-balancing valves exist for a reason — the safety focus of", tail: "is exactly about preventing scalding temperature swings." },
  related: { slug: "shower-installation-westchester-ny", anchor: "a complete new shower installation", lead: "If the whole shower is due for an update, not just the valve, consider", tail: "instead." },
});

services.push({
  slug: "urinal-installation-westchester-ny", canonical: "Urinal Installation", parent: "bathroom-remodeler-westchester-ny",
  tier: 3, type: "install",
  title: T("Urinal Installation"),
  metaDesc: "Urinal installation in Westchester County, NY for small commercial restrooms. Efficient, properly plumbed fixtures for offices, shops, and light-commercial spaces. Call us.",
  h1: "Urinal Installation in Westchester County, NY",
  subhead: "For a small business restroom, a properly plumbed urinal is a practical, water-smart addition. We handle the supply, drain, and mounting.",
  intro: [
    "Urinals aren't just for big facilities — a small office, shop, or light-commercial space often benefits from one, both for capacity and for water savings over a standard toilet.",
    "We install commercial-style urinals for small businesses around Westchester, handling the supply, drain, and secure mounting so the fixture works reliably and stays leak-free.",
  ],
  sections: [
    { h2: "When to consider a urinal", blocks: [
      { p: "If you run a small business with a restroom that sees steady use, a urinal adds capacity and cuts water use compared with a toilet. It's a common addition when a light-commercial space is being fitted out or updated." },
    ]},
    { h2: "Choosing the right fixture", blocks: [
      { p: "Water-efficient and low-flow models save noticeably in a commercial setting. We help you choose a fixture suited to your traffic and your plumbing, and confirm the wall and drain can support the installation." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We rough in or connect the supply and drain, mount the fixture securely to handle commercial use, and set the flush mechanism. We test for proper flushing and check carefully for leaks before the job is done." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the fixture, whether new supply and drain lines are needed, and the wall construction. We provide upfront pricing after assessing the space." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Commercial fixtures take heavier use, so a periodic check of the flush valve and connections keeps things reliable. Address a running or leaking unit promptly to avoid wasted water and a bigger repair." },
    ]},
  ],
  faqs: [
    { q: "Do you install urinals for small businesses?", a: "Yes. We handle light-commercial fixtures for offices, shops, and similar spaces, not just large facilities." },
    { q: "Are water-efficient urinals worth it?", a: "In a commercial restroom, yes — the water savings add up quickly with steady use." },
    { q: "Can you add one where there isn't a drain?", a: "It depends on the existing plumbing. We'll assess what's practical and tell you honestly before committing." },
    { q: "How securely is it mounted?", a: "We mount commercial fixtures to handle heavy use, properly anchored so they stay solid over time." },
    { q: "Do you provide upfront pricing for commercial work?", a: "Yes. We assess the space and give you clear pricing before starting, same as our residential work." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/commercial-buildings", anchor: "water efficiency in commercial restrooms", lead: "The EPA's resources on", tail: "explain how much efficient fixtures save in a business setting." },
  related: { slug: "commercial-plumbing-services-westchester-ny", anchor: "broader commercial plumbing help", lead: "A urinal is often one piece of", tail: "we provide for local businesses." },
});

// ============ WATER DAMAGE children ============
services.push({
  slug: "leak-detection-westchester-ny", canonical: "Leak Detection", parent: "water-damage-restoration-westchester-ny",
  tier: 2, type: "diagnostic",
  title: T("Leak Detection"),
  metaDesc: "Leak detection in Westchester County, NY. We find hidden leaks behind walls, under floors, and underground without tearing your home apart. Stop the damage early. Call us.",
  h1: "Leak Detection in Westchester County, NY",
  subhead: "A hidden leak can run for months before you see it. We find the source precisely, so we open only what we have to.",
  intro: [
    "The most expensive leaks are the ones you can't see — a pinhole behind a wall, a slab leak under the floor, a supply line weeping into a crawlspace. By the time it shows up as a stain or a smell, it's often done real damage.",
    "We use leak detection tools to pinpoint the source without tearing your home apart, so the repair is targeted and the damage stops.",
  ],
  sections: [
    { h2: "Signs of a hidden leak", blocks: [
      { p: "Your home usually gives quiet clues before a hidden leak becomes obvious:" },
      { checklist: [
        "A water bill that jumped with no change in habits",
        "The sound of running water when everything is off",
        "Warm or damp spots on the floor",
        "Musty smells, especially in the basement",
        "Staining or bubbling paint on walls or ceilings",
      ]},
    ]},
    { h2: "Where leaks hide in local homes", blocks: [
      { p: "In older Westchester homes, aging supply lines and worn fittings are common culprits, and freeze-thaw winters can start a slow pinhole leak that weeps for months. Slab and underground leaks are trickier — they show up as unexplained water or a spike in usage rather than a visible drip." },
    ]},
    { h2: "How the detection process works", blocks: [
      { p: "We start by narrowing the location using the clues and your water system, then use listening equipment and other tools to zero in on the exact spot. The goal is precision: finding the leak so we open one small area instead of chasing it through half the wall." },
      { outbound: true },
    ]},
    { h2: "What we do once we find it", blocks: [
      { p: "Once we've located the leak, we explain what's causing it and give you clear repair options with upfront pricing. Whether it's a fitting, a section of pipe, or a slab leak, fixing the source is what actually stops the damage." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "After the repair we can point out other weak spots worth watching, and suggest simple protections like leak sensors near the water heater and washer so the next one warns you early." },
    ]},
  ],
  faqs: [
    { q: "Can you find a leak without breaking walls?", a: "Usually. We narrow down the location with detection tools so we open only the small area we have to, instead of exploratory demolition." },
    { q: "How do I know I even have a hidden leak?", a: "A jump in your water bill, running-water sounds with everything off, musty smells, or damp spots are the common signs." },
    { q: "What's a slab leak?", a: "A leak in a pipe beneath a concrete floor. It often shows up as a warm spot or unexplained water, and it needs precise detection to fix efficiently." },
    { q: "How fast should I act on a suspected leak?", a: "Quickly. The longer a hidden leak runs, the more damage it does and the higher your bill climbs. Early detection saves money." },
    { q: "Can you help prevent the next leak?", a: "Yes. After a repair we can recommend leak sensors and point out aging fittings worth replacing before they fail." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "how much water household leaks waste", lead: "The EPA notes that", tail: "adds up to thousands of gallons a year — early detection pays off fast." },
  related: { slug: "slab-leak-repair-westchester-ny", anchor: "repairing a leak under the slab", lead: "When detection points to the foundation, the next step is", tail: "handled with as little disruption as possible." },
});

services.push({
  slug: "slab-leak-repair-westchester-ny", canonical: "Slab Leak Repair", parent: "water-damage-restoration-westchester-ny",
  tier: 3, type: "repair",
  title: T("Slab Leak Repair"),
  metaDesc: "Slab leak repair in Westchester County, NY. We locate and fix leaks in pipes under your concrete slab with as little disruption as possible. Stop the damage — call us.",
  h1: "Slab Leak Repair in Westchester County, NY",
  subhead: "A leak in a pipe under your slab is easy to miss and expensive to ignore. We locate it precisely and repair it with minimal disruption.",
  intro: [
    "A slab leak — a leak in a water line running beneath a concrete floor — is one of the sneakier plumbing problems. You can't see it, but it quietly undermines the slab, spikes your water bill, and can damage flooring from below.",
    "We locate slab leaks accurately and repair them the least-invasive way the situation allows, so you're not jackhammering an entire floor to fix one spot.",
  ],
  sections: [
    { h2: "Signs of a slab leak", blocks: [
      { p: "Slab leaks show up indirectly, so the clues matter:" },
      { checklist: [
        "A warm spot on the floor (from a hot-water line leak)",
        "The sound of running water with everything off",
        "An unexplained jump in your water bill",
        "Cracks in flooring or the foundation",
        "Damp or buckling floor with no obvious source",
      ]},
    ]},
    { h2: "What causes slab leaks", blocks: [
      { p: "Pipes under a slab fail from age, corrosion, shifting soil, or abrasion where a line rubs against concrete. In this region, older homes with aging copper or galvanized lines are the most common candidates, and ground movement over the years doesn't help." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "If you suspect a slab leak, note the warm spot or damp area and check your meter for movement with all water off. Shutting the main can limit damage while you wait. Don't try to open the slab yourself — precise location first is what keeps the repair small." },
    ]},
    { h2: "How we repair a slab leak", blocks: [
      { p: "We pinpoint the leak's exact location first, then choose the best repair for your situation — accessing and fixing the spot, or rerouting that section of line to avoid repeated slab work. We explain the trade-offs and give upfront pricing before doing anything." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A slab leak is never a DIY repair — the location work and the repair both require the right tools and experience. The sooner you call after spotting the signs, the less damage the leak does to your slab and floors." },
    ]},
  ],
  faqs: [
    { q: "How do you find a leak under concrete?", a: "With specialized location equipment that pinpoints the spot, so we open the smallest possible area rather than guessing." },
    { q: "Do you have to break up my whole floor?", a: "No. We locate the leak precisely first, and often can access just the spot or reroute the line to avoid repeated slab work." },
    { q: "What's the warm spot on my floor?", a: "Often a hot-water slab leak warming the floor above it — a classic sign worth acting on quickly." },
    { q: "Why did the pipe under my slab fail?", a: "Age, corrosion, soil movement, or abrasion against the concrete. Older homes with aging copper or galvanized lines are the usual candidates." },
    { q: "How urgent is a slab leak?", a: "Urgent. It wastes water and can damage your foundation and floors, so early repair saves significant money." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "the cost of ignoring household leaks", lead: "As the EPA points out about", tail: "a slow hidden leak wastes far more than most people expect." },
  related: { slug: "leak-detection-westchester-ny", anchor: "precise leak detection first", lead: "Every slab repair starts with", tail: "so we fix the exact spot and nothing more." },
});

services.push({
  slug: "burst-pipe-repair-westchester-ny", canonical: "Burst Pipe Repair", parent: "water-damage-restoration-westchester-ny",
  tier: 2, type: "repair",
  title: T("Burst Pipe Repair"),
  metaDesc: "Burst pipe repair in Westchester County, NY. A burst pipe is an emergency — we respond fast, stop the water, and repair the line. Same-day help. Call us right now.",
  h1: "Burst Pipe Repair in Westchester County, NY",
  subhead: "A burst pipe floods a home fast. The first job is stopping the water, and the second is a repair that holds. We do both, quickly.",
  intro: [
    "Few plumbing problems escalate as fast as a burst pipe. In the time it takes to find the shut-off, water can soak floors, ceilings, and belongings. It's an emergency, and it needs a fast, capable response.",
    "We respond quickly to burst pipes across Westchester, stop the water at the source, and repair the line properly so it holds — not a patch that fails again next week.",
  ],
  sections: [
    { h2: "Signs of a burst pipe", blocks: [
      { p: "Sometimes it's obvious, sometimes it's hidden in a wall. Watch for:" },
      { checklist: [
        "Water suddenly pouring or spreading with no clear source",
        "A sudden drop in water pressure",
        "Water stains spreading quickly on a wall or ceiling",
        "The sound of rushing water inside a wall",
        "No water at a fixture in freezing weather (a frozen line that may burst)",
      ]},
    ]},
    { h2: "What causes pipes to burst", blocks: [
      { p: "In Westchester, the number-one cause is freezing. Water expands as it freezes, and a pipe in an exterior wall, unheated basement, or crawlspace can split in a hard cold snap. Age and corrosion do the rest — an old, thin-walled pipe gives way under normal pressure once it's weakened." },
    ]},
    { h2: "What to do before we arrive", blocks: [
      { p: "Shut off your main water valve immediately — this is the single most important step, so know where it is before you ever need it. Then shut off electricity to any affected area if it's safe, move valuables clear of the water, and call us. Every minute the water is off is damage prevented." },
    ]},
    { h2: "How we repair a burst pipe", blocks: [
      { p: "We confirm the water is off, locate the burst, and repair or replace the damaged section with the right materials. If freezing caused it, we'll also point out how to protect that vulnerable spot so it doesn't happen again next winter. You get upfront pricing and a repair meant to last." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A burst pipe is a genuine emergency — call the moment the water is shut off. A proper repair, plus addressing why it burst, is what keeps you from reliving it. This isn't the time for a temporary patch." },
    ]},
  ],
  faqs: [
    { q: "What's the first thing I should do?", a: "Shut off your main water valve. That stops the flooding immediately. Then call us — knowing where your shut-off is ahead of time makes all the difference." },
    { q: "Do you offer emergency burst pipe service?", a: "Yes. A burst pipe is a priority; we respond as fast as we can and treat it as the emergency it is." },
    { q: "Why did my pipe burst?", a: "In this area, usually freezing — water expands as it freezes and splits the pipe. Age and corrosion are the other main causes." },
    { q: "Can you stop it from happening again?", a: "Yes. Once repaired, we'll show you how to protect that pipe — insulation, sealing drafts, or rerouting a vulnerable line before next winter." },
    { q: "Will insurance cover it?", a: "Often, sudden pipe bursts are covered, though it varies by policy. We provide clear documentation of the repair to help with your claim." },
  ],
  outbound: { url: "https://www.familyhandyman.com/list/how-to-prevent-frozen-pipes/", anchor: "preventing frozen pipes", lead: "Because freezing is the top local cause, this practical guide to", tail: "is worth reviewing before winter." },
  related: { slug: "frozen-pipe-repair-westchester-ny", anchor: "thawing a frozen pipe before it bursts", lead: "Catch it earlier and you may only need", tail: "instead of dealing with a full burst." },
});

services.push({
  slug: "frozen-pipe-repair-westchester-ny", canonical: "Frozen Pipe Repair", parent: "water-damage-restoration-westchester-ny",
  tier: 3, type: "repair",
  title: T("Frozen Pipe Repair"),
  metaDesc: "Frozen pipe repair in Westchester County, NY. We safely thaw frozen pipes and repair any that have split — before a hard freeze turns into a flood. Call for fast help.",
  h1: "Frozen Pipe Repair in Westchester County, NY",
  subhead: "A frozen pipe is a burst waiting to happen. We thaw it safely and repair any damage before the thaw turns into a flood.",
  intro: [
    "Westchester winters are hard on plumbing. When a cold snap hits, water in an exposed or poorly insulated pipe can freeze, block the line, and — as the ice expands — split the pipe. The real trouble often comes when it thaws and the water starts pouring through the crack.",
    "We handle frozen pipes safely: thawing them the right way and repairing any that have already split, so a cold morning doesn't become a flooded afternoon.",
  ],
  sections: [
    { h2: "Signs of a frozen pipe", blocks: [
      { p: "Catch it while it's still frozen and you can often prevent a burst:" },
      { checklist: [
        "No water, or just a trickle, from a faucet in cold weather",
        "Frost visible on an exposed pipe",
        "A bulge or split in a pipe",
        "Strange smells from a drain (a sign of a blockage)",
        "Pipes in an exterior wall, basement, or crawlspace during a freeze",
      ]},
    ]},
    { h2: "What causes pipes to freeze here", blocks: [
      { p: "Pipes in unheated or under-insulated spots are the ones at risk — exterior walls, unheated basements, crawlspaces, and garages. A drafty older Westchester home with original construction often has exactly these vulnerable runs, and a single cold night can be enough." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "If you find a frozen pipe that hasn't burst, open the affected faucet to relieve pressure and apply gentle warmth — never an open flame. If a pipe has already split, shut off your main water valve right away and call us. Don't crank up risky heat sources trying to thaw it fast." },
    ]},
    { h2: "How we handle frozen pipes", blocks: [
      { p: "We thaw the pipe safely and check it carefully for cracks the ice may have caused. If it's split, we repair or replace the section. Then we help you protect that vulnerable run — insulation, sealing drafts, or a smarter route — so next winter is uneventful." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If a pipe has burst, or you can't safely reach or thaw a frozen line, call right away. Improper thawing can crack the pipe or start a fire, so it's worth having it done safely." },
    ]},
  ],
  faqs: [
    { q: "Can a frozen pipe be saved before it bursts?", a: "Often, yes. If we thaw it safely before it splits, you may avoid a burst entirely. Acting quickly is key." },
    { q: "How do I thaw a pipe safely?", a: "Open the faucet to relieve pressure and apply gentle warmth — never an open flame. If it's already split, shut off the main and call us." },
    { q: "Which pipes are most likely to freeze?", a: "Those in exterior walls, unheated basements, crawlspaces, and garages — common weak spots in older Westchester homes." },
    { q: "How can I prevent frozen pipes?", a: "Insulate vulnerable pipes, seal drafts, keep the heat on during cold spells, and let a faucet drip in extreme cold. We can point out your home's weak spots." },
    { q: "What if the pipe already burst?", a: "Shut off your main water valve immediately and call us — that becomes an emergency burst pipe repair, and we respond fast." },
  ],
  outbound: { url: "https://www.thisoldhouse.com/plumbing/21016870/how-to-prevent-frozen-pipes", anchor: "protecting pipes in cold weather", lead: "This Old House has practical steps for", tail: "that every Westchester homeowner should know before winter." },
  related: { slug: "burst-pipe-repair-westchester-ny", anchor: "emergency repair if the pipe has burst", lead: "If thawing reveals a split, we move straight to", tail: "and stop the water fast." },
});

services.push({
  slug: "sump-pump-installation-westchester-ny", canonical: "Sump Pump Installation", parent: "water-damage-restoration-westchester-ny",
  tier: 2, type: "install",
  title: T("Sump Pump Installation"),
  metaDesc: "Sump pump installation in Westchester County, NY. Keep your basement dry through heavy spring rain with a reliable sump pump and battery backup. Call for a quote.",
  h1: "Sump Pump Installation in Westchester County, NY",
  subhead: "A working sump pump is the difference between a dry basement and a flooded one during Westchester's heavy spring rains. We install ones you can count on.",
  intro: [
    "When the spring rains come and the water table rises, the sump pump is what keeps a Westchester basement dry. It sits quietly in its pit for months, then earns its entire cost in one storm — as long as it's working.",
    "We install reliable sump pumps, and for finished basements we strongly recommend a battery backup, because the storms that flood basements are exactly the ones that knock out the power.",
  ],
  sections: [
    { h2: "When to consider a sump pump", blocks: [
      { p: "If your basement has ever taken on water, sits below the water table, or you're finishing it and want to protect the investment, a sump pump is a smart move. If you already have one that's over about ten years old or has failed before, replacement is cheap insurance." },
    ]},
    { h2: "Choosing the right pump", blocks: [
      { p: "Capacity should match how much water your basement can face, and for a finished space a battery backup is essential — power outages and heavy storms arrive together. We help you choose a pump and backup sized to your home and how you use the space." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We set the pump in a proper pit, connect the discharge line so water is carried well away from the foundation, and add a check valve to stop backflow. If you're adding a backup, we wire it in and test the whole system — including a simulated power loss — so you know it'll run when it matters." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the pump, whether a battery backup is included, and the state of the existing pit and discharge line. We provide upfront pricing after seeing your basement." },
    ]},
    { h2: "Keeping it ready", blocks: [
      { p: "Test the pump a couple of times a year by pouring water into the pit, keep the pit clear of debris, and check the backup battery before storm season. A two-minute test can save a finished basement." },
    ]},
  ],
  faqs: [
    { q: "Do I really need a battery backup?", a: "For a finished basement, yes. The heavy storms that overwhelm a basement are the same ones that cause power outages — a backup keeps the pump running through both." },
    { q: "How long does a sump pump last?", a: "Roughly ten years, give or take. If yours is older or has failed before, replacing it before a big storm is cheap insurance." },
    { q: "Why does my basement flood in spring?", a: "Heavy spring rain plus a high water table in this region pushes groundwater into basements. A working sump pump is the main defense." },
    { q: "How do I know if my pump is working?", a: "Pour a bucket of water into the pit — it should switch on and pump it out. We recommend testing a couple of times a year." },
    { q: "Can you install where there's no pit yet?", a: "Yes, though creating a new pit is a bigger job. We'll assess your basement and give you clear options and pricing." },
  ],
  outbound: { url: "https://www.fema.gov/floodproofing", anchor: "protecting a home from flooding", lead: "FEMA's guidance on", tail: "backs up what we see locally: a working sump system is a basement's best defense." },
  related: { slug: "water-leak-sensor-installation-westchester-ny", anchor: "leak sensors that warn you early", lead: "Pair your pump with", tail: "and you'll know the moment water shows up." },
});

services.push({
  slug: "water-leak-sensor-installation-westchester-ny", canonical: "Water Leak Sensor Installation", parent: "water-damage-restoration-westchester-ny",
  tier: 3, type: "install",
  title: T("Water Leak Sensor Installation"),
  metaDesc: "Water leak sensor installation in Westchester County, NY. Get an early warning before a small leak becomes major water damage. Simple, smart protection. Call to learn more.",
  h1: "Water Leak Sensor Installation in Westchester County, NY",
  subhead: "A small sensor near the water heater or washer can warn you the instant water appears — often before it does any real damage.",
  intro: [
    "Most water damage starts small and quiet: a slow drip under the water heater, a washing-machine hose that lets go while you're out. A water leak sensor catches exactly these — it sounds an alarm, or sends an alert, the moment it detects water.",
    "We install leak sensors at your home's high-risk spots so a small problem gets your attention while it's still small.",
  ],
  sections: [
    { h2: "When to consider leak sensors", blocks: [
      { p: "If you have a finished basement, a home you leave for stretches at a time, or aging appliances and water heater, sensors are inexpensive protection. They're especially worthwhile after you've already dealt with one leak and don't want a repeat surprise." },
    ]},
    { h2: "Choosing the right setup", blocks: [
      { p: "Sensors range from simple local alarms to smart units that alert your phone, and some tie into an automatic shut-off valve that stops the water on its own. We help you pick a setup that fits how you use your home and how much protection you want." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We place sensors at the spots most likely to leak — under the water heater, near the washing machine, by the sump pit, and under sinks — and set them up so you'll actually get the alert. If you choose an automatic shut-off, we install and test that too." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on how many sensors you want and whether you add smart alerts or an automatic shut-off. It's modest next to the cost of water damage, and we give upfront pricing." },
    ]},
    { h2: "Keeping them working", blocks: [
      { p: "Check the batteries once or twice a year and confirm the alerts still reach you. A sensor is only useful if it's powered and you'll hear it, so a quick periodic check keeps the protection real." },
    ]},
  ],
  faqs: [
    { q: "Where should leak sensors go?", a: "At the highest-risk spots: under the water heater, near the washing machine, by the sump pit, and under sinks. Those are where leaks most often start." },
    { q: "Can a sensor shut the water off automatically?", a: "Some setups tie into an automatic shut-off valve that stops the water on detection. We can install and test that if you want maximum protection." },
    { q: "Do they alert my phone?", a: "Smart sensors can. We'll help you choose between simple local alarms and connected units based on your needs." },
    { q: "Are they worth it?", a: "For the cost of a small device, catching a leak early can save thousands in damage. For finished basements and homes left empty at times, definitely." },
    { q: "Do they need maintenance?", a: "Just a battery check once or twice a year and a quick confirmation that alerts still reach you." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "how quickly small leaks add up", lead: "Given how much the EPA says", tail: "an early warning is one of the cheapest protections you can add." },
  related: { slug: "leak-detection-westchester-ny", anchor: "professional leak detection", lead: "If a sensor trips and you can't find the source, we can follow up with", tail: "to pinpoint it." },
});

// ============ PLUMBER (primary bucket) — batch A ============
services.push({
  slug: "emergency-plumbing-repair-westchester-ny", canonical: "Emergency Plumbing Repair", parent: "plumber",
  tier: 1, type: "repair", hero: { img: "hero-emergency.webp", alt: "Plumber arriving at a suburban home at dusk with a tool bag for an emergency call" },
  ogImg: "hero-emergency.webp", preload: "hero-emergency.webp",
  title: T("Emergency Plumbing Repair"),
  metaDesc: "Emergency plumbing repair in Westchester County, NY. Burst pipes, major leaks, and backups don't wait — and neither do we. Fast, same-day emergency help. Call now.",
  h1: "Emergency Plumbing Repair in Westchester County, NY",
  subhead: "When plumbing fails, every minute counts. We answer the phone, get there fast, and stop the problem before it damages your home.",
  intro: [
    "A plumbing emergency doesn't wait for business hours. A pipe bursts, a drain backs up into the house, the water heater floods the basement — and suddenly you need someone who answers the phone and actually shows up.",
    "That's the call we're built for. When something goes wrong with your plumbing, you need a local plumber who answers, arrives when promised, and fixes the problem the right way. We move fast, stop the damage, and make the repair hold.",
  ],
  sections: [
    { h2: "What counts as a plumbing emergency", blocks: [
      { p: "If it's actively damaging your home or leaving you without safe water, treat it as an emergency and call. The most common ones we respond to:" },
      { checklist: [
        "A burst or leaking pipe flooding a room",
        "Sewage backing up into tubs, sinks, or floor drains",
        "No water at all, or no hot water in winter",
        "A water heater leaking or flooding",
        "A gas smell (leave first, then call your utility and us)",
      ]},
    ]},
    { h2: "Why fast response matters", blocks: [
      { p: "Water damage compounds by the minute. A burst pipe can ruin floors, ceilings, and belongings in the time it takes to find a plumber who'll come out. A sewage backup is a health hazard the moment it starts. Getting the water stopped quickly is the whole ballgame — it's the difference between a repair and a renovation." },
      { p: "That urgency is exactly why we prioritize emergency calls and keep same-day service available. Around Armonk and across Westchester, a fast local response beats waiting on a big outfit's queue." },
    ]},
    { h2: "What to do while you wait", blocks: [
      { p: "Shut off the water — the main valve for a big leak, or the fixture's own shut-off for a smaller one. Knowing where your main shut-off is before an emergency is the best preparation you can do. For a water heater flood, cut its power or gas. If there's any risk near electricity, stay clear. Then call us and we'll talk you through anything else." },
    ]},
    { h2: "How we handle an emergency call", blocks: [
      { p: "We get the essentials on the phone, head out fast, and stop the water first. Then we diagnose the real cause and make a solid repair — not a patch that fails again tomorrow. Even under pressure, you get clear communication and upfront pricing; an emergency is no excuse for a mystery bill." },
      { outbound: true },
    ]},
    { h2: "When to call right away", blocks: [
      { p: "Don't wait out an active leak, a backup, or a no-water situation hoping it improves — it won't, and the damage grows. The moment you've shut the water off, call. Fast action is what keeps a bad night from becoming a bad month." },
    ]},
  ],
  faqs: [
    { q: "Do you offer same-day emergency service?", a: "Yes. Emergencies are our priority — we answer the phone and get to you as fast as we can, with same-day service available." },
    { q: "What should I do first in a plumbing emergency?", a: "Shut off the water — the main valve for a big leak, or the fixture shut-off for a smaller one — then call us. Cutting the water is the most important step." },
    { q: "Will I get a surprise bill for an emergency?", a: "No. Even on emergency calls we give you upfront pricing. An urgent situation is never an excuse for a mystery charge." },
    { q: "What if I smell gas?", a: "Leave the house first without flipping switches or lighting anything, call your gas utility from outside, then call us. Safety comes before the repair." },
    { q: "Where is my main water shut-off?", a: "Usually where the water line enters the home, often near the front foundation or meter. Find it now — knowing it before an emergency saves your floors." },
  ],
  outbound: { url: "https://www.fema.gov/emergency-managers/individuals-communities", anchor: "being ready for home emergencies", lead: "A little preparation goes a long way — FEMA's guidance on", tail: "includes knowing where your shut-offs are before you need them." },
  related: { slug: "burst-pipe-repair-westchester-ny", anchor: "fast burst pipe repair", lead: "One of the most common emergencies we handle is", tail: "where stopping the water fast is everything." },
});

services.push({
  slug: "water-heater-installation-westchester-ny", canonical: "Water Heater Installation", parent: "plumber",
  tier: 1, type: "install", hero: { img: "hero-water-heater.webp", alt: "Plumber installing a new tank water heater in a clean residential basement" },
  ogImg: "hero-water-heater.webp", preload: "hero-water-heater.webp",
  title: T("Water Heater Installation"),
  metaDesc: "Water heater installation in Westchester County, NY. Tank and tankless units installed cleanly and correctly for dependable hot water. Same-day when possible. Call us.",
  h1: "Water Heater Installation in Westchester County, NY",
  subhead: "Reliable hot water is one of those things you never think about until it's gone. We install water heaters that give you years of it, without the drama.",
  intro: [
    "Nobody misses their water heater until the morning it hands them a cold shower. When yours is failing, replacing it promptly — before it leaks and floods the space it's in — saves you both the cold mornings and the water damage.",
    "We install water heaters of all kinds, tank and tankless, sizing and connecting them correctly so you get dependable hot water and the full life out of the unit. It's one of the services we're known for around Westchester.",
  ],
  sections: [
    { h2: "When to replace your water heater", blocks: [
      { p: "A water heater usually gives you warning before it quits. Replacing it on your terms beats an emergency swap after it floods the basement:" },
      { checklist: [
        "It's more than about ten to twelve years old",
        "You're running out of hot water sooner than you used to",
        "Rumbling or popping noises from the tank",
        "Rusty or discolored hot water",
        "Moisture, rust, or pooling water around the base",
      ]},
    ]},
    { h2: "Choosing the right water heater", blocks: [
      { p: "The two big decisions are size and type. A tank that's too small leaves you short; too big wastes energy. Tankless units save space and heat water on demand but cost more upfront. We look at your household's real hot-water use and tell you honestly which makes sense — no pushing you toward the priciest option." },
      { p: "Local water matters too. Some outer-Westchester homes on well water have harder water that builds sediment faster, which affects both sizing and maintenance advice. We factor that in." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We safely drain and remove the old unit, set the new heater, and make the water, gas or electrical, and venting connections correctly and to code. We test everything and confirm you have hot water before we leave. And we keep the work area clean — it's your home." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Price depends on the unit you choose, whether existing connections and venting can be reused, and any code updates the swap triggers. Tankless installs cost more upfront but can save over time. You get upfront pricing after we see the setup — the number before we start, not after." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Flushing the tank once a year clears sediment and extends its life, and it matters more with the harder water some local homes have. Check the area around it now and then for moisture, and if you notice rusty water or rumbling, call before it becomes a leak." },
    ]},
  ],
  faqs: [
    { q: "Tank or tankless — which should I get?", a: "It depends on your space, budget, and hot-water habits. Tankless saves space and energy but costs more upfront. We'll lay out the honest trade-offs for your home." },
    { q: "How long does installation take?", a: "Most tank swaps are same-day. A tankless conversion or a job needing new connections takes longer; we give you a clear timeline upfront." },
    { q: "What size water heater do I need?", a: "It's based on your household's peak hot-water demand. We'll size it so you don't run out or overpay for capacity you won't use." },
    { q: "Why is my hot water rusty?", a: "Often sediment or a corroding tank. On an older unit it's usually a sign the heater is near the end of its life." },
    { q: "Do you offer same-day water heater replacement?", a: "Whenever our schedule allows, yes — a failed water heater is a priority, especially in winter." },
  ],
  outbound: { url: "https://www.energy.gov/energysaver/water-heating", anchor: "comparing water heater types", lead: "The Department of Energy's guide to", tail: "is a solid, unbiased starting point before you choose." },
  related: { slug: "tankless-water-heater-installation-westchester-ny", anchor: "going tankless for on-demand hot water", lead: "If you're weighing options, read about", tail: "and we'll help you decide." },
});

services.push({
  slug: "tankless-water-heater-installation-westchester-ny", canonical: "Tankless Water Heater Installation", parent: "plumber",
  tier: 2, type: "install",
  title: T("Tankless Water Heater Installation"),
  metaDesc: "Tankless water heater installation in Westchester County, NY. Endless on-demand hot water and space savings, installed correctly by a licensed plumber. Call to learn more.",
  h1: "Tankless Water Heater Installation in Westchester County, NY",
  subhead: "A tankless unit heats water on demand — no tank, no standby loss, and no running out mid-shower. We install them right.",
  intro: [
    "A tankless water heater skips the storage tank entirely, heating water as you use it. That means endless hot water, a smaller footprint, and no energy wasted keeping a tank warm all day. Done correctly, it's a genuine upgrade.",
    "We install tankless units properly — with the right sizing, gas or electrical capacity, and venting — so you get the on-demand performance these units are known for.",
  ],
  sections: [
    { h2: "When to consider going tankless", blocks: [
      { p: "It's a great fit if you want to reclaim the space a tank takes up, you're tired of running out of hot water, or your current unit is failing and you're ready to upgrade. It shines in homes with steady but not enormous simultaneous demand." },
    ]},
    { h2: "Choosing the right unit", blocks: [
      { p: "Tankless sizing is about flow rate — how much hot water you need at once — not tank gallons. Run too many fixtures for the unit's capacity and the water cools. We size it to your home's real simultaneous demand, and confirm your gas or electrical service can support it." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "Converting from a tank often means upgrading the gas line or electrical and adding proper venting, so we assess all of that first. We mount and connect the unit, handle the venting to code, and test it under real use before finishing. We'll tell you upfront what the conversion involves." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Tankless costs more upfront than a tank, especially if the gas line, electrical, or venting needs upgrading. It can pay back over time in energy savings and longevity. We give you the full, honest picture and upfront pricing." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Tankless units need periodic descaling, and that matters more with harder water — the mineral scale common in some local homes can shorten a unit's life if ignored. An annual flush keeps it efficient and lasting." },
    ]},
  ],
  faqs: [
    { q: "Do tankless heaters really never run out?", a: "They provide continuous hot water as long as demand stays within the unit's flow rate. Size it right for your home and you won't run out." },
    { q: "Is a tankless worth the higher cost?", a: "Often, over time — through energy savings, space savings, and a longer lifespan. We'll give you the honest math for your situation." },
    { q: "Does converting from a tank require extra work?", a: "Usually some — a gas line, electrical, or venting upgrade. We assess it first and tell you exactly what's involved before you commit." },
    { q: "Do tankless units need maintenance?", a: "Yes — periodic descaling, especially with hard water. An annual flush keeps it efficient and extends its life." },
    { q: "Will one unit handle my whole house?", a: "It depends on your simultaneous demand. We size it so it covers how your household actually uses hot water." },
  ],
  outbound: { url: "https://www.energy.gov/energysaver/tankless-or-demand-type-water-heaters", anchor: "how tankless water heaters work", lead: "The Department of Energy's overview of", tail: "explains the efficiency case clearly and without the sales pitch." },
  related: { slug: "water-heater-installation-westchester-ny", anchor: "traditional tank water heater options", lead: "Not sure tankless is right? Compare it with", tail: "and we'll help you choose." },
});

services.push({
  slug: "hot-water-system-repair-westchester-ny", canonical: "Hot Water System Repair", parent: "plumber",
  tier: 2, type: "repair",
  title: T("Hot Water System Repair"),
  metaDesc: "Hot water system repair in Westchester County, NY. No hot water, not enough, or rusty water? We diagnose and fix water heater problems fast. Same-day help. Call us.",
  h1: "Hot Water System Repair in Westchester County, NY",
  subhead: "No hot water, or not enough of it? Before you replace the whole unit, let us see whether a repair will get you back to normal.",
  intro: [
    "Losing hot water is one of those problems that stops a household in its tracks. But a water heater that's acting up doesn't always need replacing — sometimes a repair gets you years more out of it.",
    "We diagnose hot water problems and fix what's fixable, and we'll tell you honestly when a unit is genuinely past saving rather than pushing a replacement you don't need yet.",
  ],
  sections: [
    { h2: "Signs your hot water system needs repair", blocks: [
      { p: "These point to a repairable problem worth looking at before you replace anything:" },
      { checklist: [
        "No hot water, or it runs out fast",
        "Water that's lukewarm no matter the setting",
        "Rusty, cloudy, or smelly hot water",
        "Rumbling, popping, or banging from the tank",
        "A pilot light that won't stay lit (gas units)",
      ]},
    ]},
    { h2: "What causes hot water problems", blocks: [
      { p: "Common culprits are a failed heating element or thermostat, a bad pilot or igniter on a gas unit, or sediment built up in the tank — the harder water in some local homes accelerates that buildup. Sometimes it's a simple part; sometimes it's the sign of an aging unit. Diagnosis tells the difference." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "Check that the unit has power or a lit pilot and that nothing tripped a breaker, and note exactly what's happening — no hot water, not enough, or discolored. If you see water pooling around the base, shut off its supply and call promptly; that can signal a tank leak, which is not repairable." },
    ]},
    { h2: "How we repair it", blocks: [
      { p: "We diagnose the actual cause — element, thermostat, igniter, sediment, or the tank itself — and repair what makes sense. If sediment is the issue we can flush the tank; if a part failed we replace it. And if the tank is leaking or simply worn out, we'll tell you straight so you're not paying to repair something that needs replacing." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "Anything involving gas, electrical elements, or a leaking tank should go to a pro. If you've lost hot water in winter, don't tough it out — call, and we'll get your system diagnosed quickly." },
    ]},
  ],
  faqs: [
    { q: "Can my water heater be repaired instead of replaced?", a: "Often, yes — a failed element, thermostat, or igniter is a repair. We'll tell you honestly when a repair makes sense and when replacement is the better value." },
    { q: "Why is my water only lukewarm?", a: "Commonly a failed heating element or thermostat, or heavy sediment in the tank. We diagnose which before recommending anything." },
    { q: "Is rusty hot water dangerous?", a: "It's usually a sign of corrosion inside the tank or pipes. It's worth checking soon, as it can mean the tank is nearing the end of its life." },
    { q: "What does rumbling from the tank mean?", a: "Typically sediment buildup. Flushing can help, but on an older unit it may signal it's wearing out." },
    { q: "Do you offer same-day hot water repair?", a: "Whenever we can — losing hot water, especially in winter, is something we treat as a priority." },
  ],
  outbound: { url: "https://www.energy.gov/energysaver/water-heating", anchor: "water heater basics and upkeep", lead: "The Department of Energy's", tail: "guidance helps you understand what your unit needs to run well." },
  related: { slug: "water-heater-installation-westchester-ny", anchor: "replacing a water heater that's past repair", lead: "When a unit truly is done, we can move to", tail: "with honest advice on the right replacement." },
});

services.push({
  slug: "toilet-repair-westchester-ny", canonical: "Toilet Repair", parent: "plumber",
  tier: 3, type: "repair",
  title: T("Toilet Repair"),
  metaDesc: "Toilet repair in Westchester County, NY. Running, clogging, leaking, or rocking toilet? We fix it fast and tell you when repair beats replacement. Call for same-day help.",
  h1: "Toilet Repair in Westchester County, NY",
  subhead: "A running or leaking toilet wastes water and gets on your nerves. Most are a quick fix — we'll have it working right again.",
  intro: [
    "A toilet that runs all night, clogs constantly, or rocks on its base is more than an annoyance — a running toilet alone can waste a surprising amount of water and money. The good news is that most toilet problems are quick, inexpensive repairs.",
    "We fix the common toilet troubles fast, and we'll tell you honestly when a toilet is worth repairing versus replacing.",
  ],
  sections: [
    { h2: "Signs your toilet needs repair", blocks: [
      { p: "The usual suspects, most of which are simple fixes:" },
      { checklist: [
        "It runs constantly or cycles on its own",
        "It clogs frequently or flushes weakly",
        "Water pools around the base",
        "The toilet rocks or feels loose",
        "The handle sticks or must be held down",
      ]},
    ]},
    { h2: "What causes toilet problems", blocks: [
      { p: "A running toilet is usually a worn flapper or fill valve — cheap parts that wear out. Frequent clogs can mean a partial blockage or a weak low-flow design. Water at the base often means a failed wax seal, and a rocking toilet breaks that seal, which is why it leaks." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "For a clog, a good plunger often does it — but skip chemical cleaners in the toilet. For a runner, you can lift the tank lid and check whether the flapper is seating. If water is pooling at the base or the toilet rocks, don't keep using it hard; that leak can damage the floor." },
    ]},
    { h2: "How we repair it", blocks: [
      { p: "We diagnose the specific issue and fix it — new flapper or fill valve for a runner, clearing a stubborn clog, or resetting the toilet with a fresh wax seal to stop a base leak and the rocking. If the toilet is cracked or truly worn out, we'll tell you and can replace it instead." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If a plunger and a new flapper don't solve it, or water is leaking at the base, it's worth a call — a persistent leak damages the floor and subfloor, which costs far more than the repair." },
    ]},
  ],
  faqs: [
    { q: "Why does my toilet keep running?", a: "Almost always a worn flapper or fill valve — inexpensive parts we can replace quickly to stop the waste." },
    { q: "Water is pooling at the base — what's wrong?", a: "Usually a failed wax seal, often because the toilet is rocking. We reset it with a new seal to stop the leak." },
    { q: "Should I repair or replace my toilet?", a: "If it's cracked, ancient, or a constant problem, replacement may be smarter. For most issues, a repair is cheaper and works fine — we'll tell you honestly." },
    { q: "Can you fix a weak flush?", a: "Yes. It can be a clog, mineral buildup in the jets, or worn parts. We find the cause and restore a proper flush." },
    { q: "Do you offer same-day toilet repair?", a: "Whenever our schedule allows — a broken or leaking toilet is worth handling quickly." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "how much a running toilet wastes", lead: "A silent running toilet is a bigger deal than it seems — the EPA's figures on", tail: "show it can waste hundreds of gallons a day." },
  related: { slug: "toilet-installation-westchester-ny", anchor: "installing a new toilet", lead: "When a toilet is beyond a sensible repair, we can move to", tail: "with an efficient model." },
});

services.push({
  slug: "pipe-repair-westchester-ny", canonical: "Pipe Repair", parent: "plumber",
  tier: 2, type: "repair",
  title: T("Pipe Repair"),
  metaDesc: "Pipe repair in Westchester County, NY. Leaks, pinholes, and corroded pipe fixed properly by a licensed plumber. We find the cause and make it last. Call for help today.",
  h1: "Pipe Repair in Westchester County, NY",
  subhead: "A leaking or corroded pipe rarely fixes itself — it gets worse. We repair it properly and tell you if the bigger picture needs attention.",
  intro: [
    "A dripping joint, a pinhole leak, a corroded section of pipe — these start small and quietly get worse, often hidden in a wall or basement until they've done damage. Repairing a pipe promptly and properly is what keeps a minor issue from becoming a major one.",
    "We repair leaking and damaged pipes throughout Westchester homes, fixing the specific problem and letting you know if it's a sign of something bigger, like aging pipe that's ready for replacement.",
  ],
  sections: [
    { h2: "Signs you need pipe repair", blocks: [
      { p: "Some pipe problems are obvious, others hide. Watch for:" },
      { checklist: [
        "Visible drips, moisture, or corrosion on a pipe",
        "Water stains on walls, ceilings, or floors",
        "A drop in water pressure",
        "A higher water bill with no change in use",
        "Discolored or rusty water at the tap",
      ]},
    ]},
    { h2: "What causes pipe problems here", blocks: [
      { p: "Age and corrosion top the list. Many older Westchester homes still have galvanized steel or aging copper that corrodes from the inside, leading to pinhole leaks and rust. Freeze-thaw winters stress pipes further, and hard water in some areas speeds up mineral buildup and wear." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "For an active leak, shut off the water — the fixture valve or the main — and put a bucket under a drip. Don't rely on tape as anything more than a stopgap. Note where the leak is and whether the water is discolored; it helps us come prepared." },
    ]},
    { h2: "How we repair pipes", blocks: [
      { p: "We locate the leak precisely, then repair or replace the affected section with the right material for your system. If we find that the leak is one symptom of pipe that's corroding throughout, we'll tell you honestly so you can decide whether a larger repair or repiping makes more sense than chasing leaks one at a time." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A hidden leak or one that keeps recurring needs a proper diagnosis, not another patch. And if you're seeing repeated pinhole leaks, that's a sign to call and talk about the bigger picture before the next one floods something." },
    ]},
  ],
  faqs: [
    { q: "Can you just fix the one leak?", a: "Yes — we repair the specific leak. If it's part of a larger corrosion problem, we'll tell you honestly so you can decide how far to go." },
    { q: "Why do I keep getting pinhole leaks?", a: "Recurring pinholes usually mean the pipe is corroding throughout, common in older copper or galvanized systems. At that point, repiping a section often beats repeated repairs." },
    { q: "Is a small drip really worth fixing now?", a: "Yes. Small drips get worse and can cause hidden damage. Fixing early is far cheaper than the water damage later." },
    { q: "What kind of pipe do you use for repairs?", a: "We match the right modern material to your system and the situation, so the repair is durable and compatible." },
    { q: "Can you find a leak inside a wall?", a: "Yes — we use leak detection to locate it precisely and open only the area we need to." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "the true cost of a small leak", lead: "The EPA's data on", tail: "makes the case for fixing a drip sooner rather than later." },
  related: { slug: "repiping-westchester-ny", anchor: "repiping an aging plumbing system", lead: "When leaks keep coming, it may be time for", tail: "rather than another patch." },
});

services.push({
  slug: "pipe-replacement-westchester-ny", canonical: "Pipe Replacement", parent: "plumber",
  tier: 3, type: "install",
  title: T("Pipe Replacement"),
  metaDesc: "Pipe replacement in Westchester County, NY. When a pipe is beyond repair, we replace the section cleanly with modern, durable materials. Upfront pricing. Call us.",
  h1: "Pipe Replacement in Westchester County, NY",
  subhead: "Some pipes are past patching. When a section has corroded or failed, replacing it with modern materials is the fix that actually lasts.",
  intro: [
    "There's a point where repairing a pipe stops making sense — when it's so corroded or damaged that another patch would just fail again. Replacing that section with modern, durable material is the honest, lasting solution.",
    "We replace failed and aging pipe sections in Westchester homes, doing the work cleanly and telling you plainly when replacement beats repair.",
  ],
  sections: [
    { h2: "When to consider pipe replacement", blocks: [
      { p: "Repeated leaks in the same area, visibly corroded or scaled pipe, rusty water, or old galvanized lines that restrict flow all point toward replacement rather than another repair. If you're already opening a wall for a remodel, it's a smart time to replace aging pipe while it's accessible." },
    ]},
    { h2: "Choosing the right material", blocks: [
      { p: "Modern copper and PEX each have their place, and the right choice depends on the location, your water, and the application. We recommend the material that fits your system and your home rather than a one-size-fits-all answer, and we make sure it's compatible with what it connects to." },
    ]},
    { h2: "Our replacement process", blocks: [
      { p: "We isolate and drain the line, remove the failed section, and install the new pipe with proper connections and support. We test under pressure to confirm there are no leaks before closing anything up, and we keep the work area clean throughout." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on how much pipe is being replaced, how accessible it is, and the material chosen. Replacing a hidden section behind finished walls takes more work than an exposed run in the basement. We give upfront pricing after seeing the job." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "New pipe is low-maintenance, but keeping an eye on water pressure and color, and addressing any new drip quickly, keeps small issues small. If part of your system is old, replacing it in sensible stages spreads the cost." },
    ]},
  ],
  faqs: [
    { q: "Repair or replace — how do you decide?", a: "If a pipe keeps leaking, is heavily corroded, or restricts flow, replacement lasts. For an isolated, sound-pipe leak, repair is fine. We give you an honest read." },
    { q: "What material will you use?", a: "The right one for the location and your water — often copper or PEX. We choose based on the application, not a blanket rule." },
    { q: "Do you have to open my walls?", a: "Only where necessary. For hidden runs we locate precisely and open the minimum needed; exposed pipe is simpler." },
    { q: "How disruptive is pipe replacement?", a: "It depends on scope and access. We keep disruption and mess to a minimum and give you a clear timeline upfront." },
    { q: "Should I replace old galvanized pipe?", a: "If it's restricting flow or causing rusty water, yes — galvanized corrodes from the inside over decades. Replacing it restores flow and water quality." },
  ],
  outbound: { url: "https://www.iapmo.org", anchor: "plumbing material standards", lead: "Modern pipe choices are guided by", tail: "which set the standards for safe, durable materials." },
  related: { slug: "pipe-repair-westchester-ny", anchor: "a targeted pipe repair", lead: "If the pipe is still sound apart from one spot, you may only need", tail: "instead of a full replacement." },
});

services.push({
  slug: "repiping-westchester-ny", canonical: "Repiping", parent: "plumber",
  tier: 3, type: "install",
  title: T("Repiping"),
  metaDesc: "Repiping in Westchester County, NY. When old galvanized or corroded pipes cause leaks and rusty water throughout, whole-home repiping is the lasting fix. Call to discuss.",
  h1: "Repiping in Westchester County, NY",
  subhead: "When leaks and rusty water keep coming from old pipes throughout the house, repiping ends the cycle for good.",
  intro: [
    "There comes a time in an older home when patching one pipe after another stops making sense — the whole system is aging out at once. Repiping replaces the failing pipes throughout the home, ending the endless cycle of leaks and rusty water.",
    "It's a bigger project, but for the right home it's the fix that finally solves the problem instead of postponing it. We'll tell you honestly whether your home is at that point.",
  ],
  sections: [
    { h2: "When to consider repiping", blocks: [
      { p: "If you're getting repeated pinhole leaks, rusty or discolored water at multiple fixtures, low pressure throughout, or you know the home still has original galvanized pipe from decades ago, whole-home repiping is worth considering. It's common in older Westchester housing stock." },
    ]},
    { h2: "Choosing the right approach", blocks: [
      { p: "We plan a repipe to minimize disruption — mapping the runs, choosing modern copper or PEX to suit your home, and staging the work sensibly. The goal is a complete, durable system with as little impact on your daily life as possible." },
    ]},
    { h2: "Our repiping process", blocks: [
      { p: "We map the existing system, run new lines with minimal wall opening where we can, connect and pressure-test everything, and then handle the patching cleanly. We keep you informed at each stage, and give upfront pricing so a big project doesn't come with big surprises." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Repiping cost depends on the home's size, the number of fixtures, how accessible the pipes are, and the material. It's a real investment, but it ends the repeated-repair spending and restores water quality and pressure. We provide a clear, upfront quote." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "A fresh system is essentially maintenance-free for years. Just keep an eye on pressure and water quality, and you shouldn't be thinking about your pipes again for a long time." },
    ]},
  ],
  faqs: [
    { q: "How do I know if I need a whole repipe?", a: "Repeated leaks across the house, rusty water at several fixtures, low pressure throughout, and known old galvanized pipe are the main signs. We'll assess and tell you honestly." },
    { q: "How disruptive is repiping?", a: "It's a real project, but we plan it to minimize wall opening and daily disruption, and we handle the cleanup. We'll set clear expectations upfront." },
    { q: "How long does it take?", a: "It depends on the home's size and layout — often a few days. We give you a specific timeline before starting." },
    { q: "Is repiping worth the cost?", a: "For a home with failing pipes throughout, yes — it ends the repeated-repair spending and restores pressure and water quality for decades." },
    { q: "Copper or PEX?", a: "Both are good modern options; the right one depends on your home. We'll recommend based on the application, not a blanket preference." },
  ],
  outbound: { url: "https://www.phccweb.org", anchor: "guidance on choosing a plumbing professional", lead: "For a project this size, the national plumbing association at", tail: "offers good advice on what to expect from a qualified plumber." },
  related: { slug: "low-water-pressure-repair-westchester-ny", anchor: "fixing low water pressure", lead: "If aging pipe is choking your flow, repiping often solves the", tail: "you've been living with." },
});

services.push({
  slug: "water-line-replacement-westchester-ny", canonical: "Water Line Replacement", parent: "plumber",
  tier: 3, type: "install",
  title: T("Water Line Replacement"),
  metaDesc: "Water line replacement in Westchester County, NY. A failing main water line means low pressure, leaks, or discolored water. We replace it and restore reliable flow. Call us.",
  h1: "Water Line Replacement in Westchester County, NY",
  subhead: "The water line that feeds your home is easy to forget until it fails. When it does, we replace it and restore clean, full-pressure water.",
  intro: [
    "The main water line brings fresh water from the street into your home. When it starts to fail — from age, corrosion, or ground movement — you get low pressure, discolored water, or a leak in the yard that spikes your bill.",
    "We replace failing water lines and restore the reliable, full-pressure water your home should have, with as little disruption to your property as the job allows.",
  ],
  sections: [
    { h2: "When to consider replacement", blocks: [
      { p: "Persistent low pressure throughout the house, discolored water coming into the home, an unexplained jump in your water bill, or a wet, soft patch in the yard along the line's path all point to a failing water line. Older homes with original service lines are the usual candidates." },
    ]},
    { h2: "Choosing the right approach", blocks: [
      { p: "We assess the line's route, depth, and condition, then choose the material and method that fit your property. The aim is a durable new line installed with minimal disruption to your yard and driveway." },
    ]},
    { h2: "Our replacement process", blocks: [
      { p: "We locate the existing line, plan the replacement route, and install the new line with proper connections at both ends. We test for full pressure and no leaks, and restore the site as cleanly as possible. You get upfront pricing before any digging." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the line's length and depth, what's above it (lawn, driveway, walkway), and the material. We assess it all and give you clear, upfront pricing before we start." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "A new water line is essentially maintenance-free. Just note where it runs so future landscaping or projects don't disturb it, and keep an eye on pressure and water clarity." },
    ]},
  ],
  faqs: [
    { q: "How do I know my main water line is failing?", a: "Low pressure throughout, discolored water, a spiking bill, or a soggy patch in the yard along the line are the main signs." },
    { q: "Will you dig up my whole yard?", a: "We plan the route to minimize disruption and restore the site as cleanly as we can. We'll walk you through what to expect first." },
    { q: "Why did my water line fail?", a: "Usually age and corrosion, sometimes ground movement. Older homes with original service lines are the most common candidates." },
    { q: "How long does replacement take?", a: "It depends on length, depth, and what's above the line. We give you a clear timeline and upfront pricing before starting." },
    { q: "Will it fix my low pressure?", a: "If the failing line is the cause, yes — a new, properly sized line restores full flow to the home." },
  ],
  outbound: { url: "https://www.epa.gov/ground-water-and-drinking-water", anchor: "safe drinking water at home", lead: "A sound service line matters for water quality — the EPA's resources on", tail: "explain why the pipe bringing water in is worth keeping in good shape." },
  related: { slug: "low-water-pressure-repair-westchester-ny", anchor: "diagnosing low water pressure", lead: "If pressure is your main complaint, start with", tail: "to confirm the line is the cause." },
});

services.push({
  slug: "water-main-repair-westchester-ny", canonical: "Water Main Repair", parent: "plumber",
  tier: 3, type: "repair",
  title: T("Water Main Repair"),
  metaDesc: "Water main repair in Westchester County, NY. A leaking or broken water main is urgent — we find it and repair it fast to restore water and stop the waste. Call now.",
  h1: "Water Main Repair in Westchester County, NY",
  subhead: "A broken water main wastes water, floods your yard, and can cut off your supply. We locate and repair it quickly.",
  intro: [
    "A problem with the water main — the line that delivers water to your home — is not something to sit on. A break or major leak wastes water, undermines your yard, and can leave you without a supply. It needs prompt, capable attention.",
    "We locate and repair water main problems quickly, stopping the waste and restoring your home's water with as little disruption as we can manage.",
  ],
  sections: [
    { h2: "Signs of a water main problem", blocks: [
      { p: "A main-line issue usually makes itself known. Watch for:" },
      { checklist: [
        "A sudden drop in water pressure throughout the home",
        "Discolored or dirty water at every tap",
        "A soggy or sinking area in the yard",
        "An unexplained spike in your water bill",
        "Water pooling or bubbling up near the street or foundation",
      ]},
    ]},
    { h2: "What causes water main failures", blocks: [
      { p: "Age and corrosion are the main causes, along with ground movement and the freeze-thaw cycles of local winters that stress a buried line over time. Older service lines in established Westchester neighborhoods are the most common to fail." },
    ]},
    { h2: "What to do before we arrive", blocks: [
      { p: "If you can, shut off water at the main to limit waste and flooding, and keep clear of any pooling water near electrical service. Note where you see water surfacing — it helps us locate the break faster when we get there." },
    ]},
    { h2: "How we repair a water main", blocks: [
      { p: "We locate the break or leak, confirm the cause, and repair or replace the affected section with proper materials and connections. We test for full restored pressure and no leaks, then restore the site. Even on an urgent job you get upfront pricing on the fix." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "A water main problem is urgent and not a DIY repair — it involves the buried line under pressure and often coordination on where responsibility begins. Call promptly so we can stop the waste and restore your water." },
    ]},
  ],
  faqs: [
    { q: "How urgent is a water main leak?", a: "Very. It wastes water continuously, can undermine your yard and foundation, and may cut your supply. Call promptly so we can stop it." },
    { q: "Can you find the break without digging up everything?", a: "Yes — we locate the problem first so the repair is targeted rather than exploratory." },
    { q: "Who's responsible, me or the utility?", a: "It depends where the break is — the utility typically owns the line to a point, and the homeowner owns the rest. We'll help you understand which side it's on." },
    { q: "Why did my water main break?", a: "Usually age and corrosion, sometimes ground movement or freeze stress. Older service lines are the most common to fail." },
    { q: "Will my water be off during the repair?", a: "Briefly, while we work on the line. We keep the interruption as short as the repair allows and tell you what to expect." },
  ],
  outbound: { url: "https://www.epa.gov/ground-water-and-drinking-water", anchor: "protecting your drinking water supply", lead: "Because the main carries your drinking water, the EPA's information on", tail: "is relevant to keeping that line sound." },
  related: { slug: "water-line-replacement-westchester-ny", anchor: "replacing a failing service line", lead: "If the main is failing along its length rather than at one spot, we may recommend", tail: "instead of a repeated repair." },
});

services.push({
  slug: "faucet-installation-westchester-ny", canonical: "Faucet Installation", parent: "plumber",
  tier: 3, type: "install",
  title: T("Faucet Installation"),
  metaDesc: "Faucet installation in Westchester County, NY. Kitchen and bathroom faucets installed cleanly and leak-free, including efficient models. Quick service. Call to schedule.",
  h1: "Faucet Installation in Westchester County, NY",
  subhead: "A new faucet freshens a kitchen or bath instantly — as long as it's installed leak-free. We handle the connections cleanly.",
  intro: [
    "Swapping a faucet is one of the quickest ways to update a kitchen or bathroom, but a rushed install leaves you with drips under the sink and connections that seep. Done properly, a new faucet is tight, smooth, and trouble-free.",
    "We install kitchen and bathroom faucets of all kinds, handling the supply connections and shut-offs so it works perfectly and doesn't leak.",
  ],
  sections: [
    { h2: "When to consider a new faucet", blocks: [
      { p: "Constant dripping that won't quit, corrosion, low or sputtering flow, or simply wanting a fresh look or a more efficient model are all good reasons. If the shut-off valves under the sink are old and stiff, it's a good time to update those too." },
    ]},
    { h2: "Choosing the right faucet", blocks: [
      { p: "Beyond looks, consider the number of mounting holes in your sink, the reach and height you need, and water efficiency. We help you choose a quality faucet that fits your sink and will hold up, rather than a bargain unit that drips again in a year." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We remove the old faucet, clean up the mounting area, and install the new one with fresh supply connections, replacing worn shut-off valves if needed. We check for smooth operation and confirm there are no leaks at the connections before we finish." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the faucet and whether the shut-off valves or supply lines need replacing. It's usually a quick job with upfront pricing you hear before we start." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Clean the aerator if flow drops (mineral buildup is common with harder water), and address any drip early before it wears the seals. A quality faucet installed well should serve you for years." },
    ]},
  ],
  faqs: [
    { q: "How long does faucet installation take?", a: "Usually well under an hour for a straightforward swap. If the shut-off valves need replacing, a bit longer — we'll tell you upfront." },
    { q: "Can you replace the shut-off valves too?", a: "Yes. If the valves under the sink are old or stiff, we can replace them while installing the faucet." },
    { q: "Why is my new faucet's flow weak?", a: "Often a clogged aerator from mineral buildup. It's a quick clean or replacement — common with harder local water." },
    { q: "Do you install any brand?", a: "Yes, we install standard kitchen and bathroom faucets of all types. We can also advise on choosing a quality one." },
    { q: "Will it leak under the sink?", a: "Not when it's installed properly. We use fresh connections and leak-test before finishing." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/bathroom-faucets", anchor: "water-efficient faucets", lead: "The EPA's information on", tail: "shows how a WaterSense model cuts usage without a weaker stream." },
  related: { slug: "fixture-replacement-westchester-ny", anchor: "replacing other worn fixtures", lead: "While we're at it, ask about", tail: "if other fixtures around the house are aging too." },
});

services.push({
  slug: "garbage-disposal-repair-westchester-ny", canonical: "Garbage Disposal Repair", parent: "plumber",
  tier: 3, type: "repair",
  title: T("Garbage Disposal Repair"),
  metaDesc: "Garbage disposal repair in Westchester County, NY. Jammed, humming, leaking, or dead disposal? We repair or replace it and get your kitchen sink working. Call us.",
  h1: "Garbage Disposal Repair in Westchester County, NY",
  subhead: "A jammed or dead disposal brings the kitchen sink to a halt. We get it running again — or replace it if it's done.",
  intro: [
    "A garbage disposal is easy to take for granted until it hums, jams, leaks, or goes completely dead — and then the whole kitchen sink is out of commission. Most disposal problems are quick to sort out.",
    "We repair jammed, leaking, and dead disposals, and replace the ones that are truly finished, so your kitchen sink is back to normal fast.",
  ],
  sections: [
    { h2: "Signs your disposal needs attention", blocks: [
      { p: "Disposal trouble is usually easy to spot:" },
      { checklist: [
        "It hums but won't turn (a jam)",
        "It's completely dead with no sound",
        "Water leaks from underneath it",
        "It drains slowly or backs up",
        "Persistent bad smells or unusual grinding noises",
      ]},
    ]},
    { h2: "What causes disposal problems", blocks: [
      { p: "Jams from bones, fibrous scraps, or utensils are the most common. A humming, non-turning unit usually has a jam or a tripped internal breaker. Leaks come from worn seals or connections, and a totally dead unit may just need a reset — or may have reached the end of its life." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "If it's humming, turn it off — running a jammed motor can burn it out. Check for and press the reset button on the bottom of the unit, and make sure it has power. Never put your hand into the disposal. If that doesn't do it, give us a call." },
    ]},
    { h2: "How we repair it", blocks: [
      { p: "We diagnose the issue — clearing a jam, resetting or repairing the motor, or fixing a leaking connection. If the unit is worn out or the motor is gone, we'll tell you and can install a new one. Either way, you get your kitchen sink back with upfront pricing." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If the reset and clearing a visible jam don't revive it, or it's leaking, call rather than forcing it. A burned-out motor or a leak needs proper repair or replacement." },
    ]},
  ],
  faqs: [
    { q: "My disposal just hums — what's wrong?", a: "It's jammed. Turn it off (running it can burn out the motor), and if the reset button and clearing the jam don't fix it, we can." },
    { q: "Where's the reset button?", a: "On the bottom of the disposal unit. Pressing it fixes a surprising number of 'dead' disposals — worth trying before you call." },
    { q: "Repair or replace?", a: "A jam or leak is usually a repair. A burned-out motor or an old, worn unit is often better replaced. We'll give you the honest call." },
    { q: "Why does my disposal smell?", a: "Trapped food debris. Cleaning helps, but persistent smells with slow draining can mean a partial clog we can clear." },
    { q: "What shouldn't go in a disposal?", a: "Bones, fibrous foods like celery, grease, and starchy items like potato peels. Keeping those out prevents most jams." },
  ],
  outbound: { url: "https://www.epa.gov", anchor: "reducing food waste at home", lead: "A disposal isn't the only answer to kitchen scraps — the EPA's tips on", tail: "can ease the load on both your disposal and your drains." },
  related: { slug: "drain-cleaning-westchester-ny", anchor: "clearing the kitchen drain behind it", lead: "If the disposal is fine but the sink still drains slowly, you may need", tail: "instead." },
});

// ============ PLUMBER (primary bucket) — batch B ============
services.push({
  slug: "fixture-replacement-westchester-ny", canonical: "Fixture Replacement", parent: "plumber",
  tier: 3, type: "install",
  title: T("Fixture Replacement"),
  metaDesc: "Fixture replacement in Westchester County, NY. Faucets, valves, shut-offs, and worn plumbing fixtures swapped cleanly and leak-free by a licensed plumber. Call us.",
  h1: "Fixture Replacement in Westchester County, NY",
  subhead: "Old, corroded, or dripping fixtures are worth replacing before they leak. We swap them cleanly, from faucets to shut-off valves.",
  intro: [
    "Plumbing fixtures don't last forever. Faucets corrode, shut-off valves seize, supply lines stiffen, and old fixtures start to drip. Replacing a worn fixture before it fails is a small job that prevents a bigger, wetter one.",
    "We replace worn and dated plumbing fixtures throughout the home — cleanly, correctly, and leak-free.",
  ],
  sections: [
    { h2: "When to replace a fixture", blocks: [
      { p: "Persistent drips, visible corrosion, stiff or seized valves, or fixtures that are simply old and inefficient are all good candidates for replacement. Seized shut-off valves are worth doing proactively — you want them working the day you actually need to shut water off." },
    ]},
    { h2: "Choosing the right fixtures", blocks: [
      { p: "We help you choose fixtures that fit your existing plumbing and hold up well, rather than the cheapest option that fails again soon. Where it makes sense, we'll point out efficient models that trim water use without sacrificing performance." },
    ]},
    { h2: "Our replacement process", blocks: [
      { p: "We remove the old fixture, check and update the connections and shut-offs, and install the new one properly. We test for smooth operation and confirm there are no leaks before we finish, and we clean up after ourselves." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the fixtures and whether connections or valves need updating. Most fixture swaps are quick, and you get upfront pricing before we begin." },
    ]},
    { h2: "Keeping fixtures in shape", blocks: [
      { p: "Address drips early, clean aerators and showerheads when minerals build up, and exercise shut-off valves occasionally so they don't seize. Small attention keeps fixtures working and leak-free." },
    ]},
  ],
  faqs: [
    { q: "What counts as a fixture?", a: "Faucets, valves, shut-offs, supply lines, and similar hardware. We replace the worn plumbing fixtures around your home." },
    { q: "Should I replace old shut-off valves?", a: "Proactively, yes. A seized shut-off is useless in an emergency — replacing it beforehand means it works when you need it." },
    { q: "Can you match my existing style?", a: "Usually. We'll help you choose fixtures that fit your plumbing and your look, and advise if anything needs adapting." },
    { q: "Is it worth replacing a slightly dripping fixture?", a: "Yes. A small drip wastes water and gets worse. Replacing early is far cheaper than the damage a failed fixture can cause." },
    { q: "How long does it take?", a: "Most fixture swaps are quick — often under an hour each. We'll give you a clear estimate upfront." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/products", anchor: "efficient plumbing products", lead: "When it's time to choose, the EPA's list of", tail: "makes it easy to pick fixtures that save water." },
  related: { slug: "faucet-installation-westchester-ny", anchor: "installing a specific new faucet", lead: "For a kitchen or bath faucet in particular, see", tail: "which we handle the same clean way." },
});

services.push({
  slug: "outdoor-faucet-repair-westchester-ny", canonical: "Outdoor Faucet Repair", parent: "plumber",
  tier: 3, type: "repair",
  title: T("Outdoor Faucet Repair"),
  metaDesc: "Outdoor faucet repair in Westchester County, NY. Leaking, frozen, or broken hose bibs and spigots fixed before they cause damage. Freeze-proof options too. Call us.",
  h1: "Outdoor Faucet Repair in Westchester County, NY",
  subhead: "A leaking or frozen outdoor faucet can quietly damage your home's exterior — and the wall behind it. We fix it and help you freeze-proof it.",
  intro: [
    "The outdoor faucet, or hose bib, takes a beating — sun, freezing winters, and years of hose-yanking. When it leaks, sticks, or won't shut off, water can seep into the wall behind it, and in a Westchester winter a poorly protected spigot is a classic cause of a burst pipe inside the wall.",
    "We repair and replace outdoor faucets and can install freeze-resistant models so a cold snap doesn't turn into an interior leak.",
  ],
  sections: [
    { h2: "Signs your outdoor faucet needs repair", blocks: [
      { p: "Don't ignore these — the damage often happens behind the wall:" },
      { checklist: [
        "It drips or leaks even when fully closed",
        "The handle is hard to turn or won't shut off",
        "Water leaks from the wall around the faucet when it's on",
        "No water from it after winter (a possible freeze burst)",
        "Low pressure or a sputtering flow",
      ]},
    ]},
    { h2: "What causes outdoor faucet problems", blocks: [
      { p: "Worn washers and seals cause most drips. But the big one here is freezing: water left in an outdoor faucet or the pipe behind it can freeze and split it, and the leak then shows up inside the wall when it thaws. Older standard spigots are especially prone to this." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "In fall, disconnect hoses and shut off the interior valve that feeds the outdoor faucet if you have one, then drain the spigot. If you turn it on in spring and get no water or hear water in the wall, shut it off and call — that's a sign it froze and split over winter." },
    ]},
    { h2: "How we repair it", blocks: [
      { p: "We diagnose whether it's a worn seal, a damaged valve, or a freeze burst behind the wall. We repair or replace the faucet, and where it makes sense we install a freeze-resistant frost-proof model that drains itself to prevent the winter problem from repeating." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If water leaks into the wall when the faucet runs, or you suspect a freeze burst, call rather than ignoring it — the hidden damage is what makes this repair worth doing promptly." },
    ]},
  ],
  faqs: [
    { q: "Why does my outdoor faucet leak into the wall?", a: "Often a freeze burst in the pipe behind it, or a failed seal. Either way, water in the wall means it needs attention before it causes damage." },
    { q: "Can I prevent my spigot from freezing?", a: "Yes — disconnect hoses in fall, shut off the interior feed valve, and drain the faucet. A frost-proof faucet helps even more." },
    { q: "What's a frost-proof faucet?", a: "One designed so the shut-off happens inside the heated wall and the spout drains, so there's no water left outside to freeze. We can install one." },
    { q: "It drips when off — big deal?", a: "It wastes water and can worsen. Usually a worn washer or seal, which is a quick repair." },
    { q: "No water from it in spring — now what?", a: "It likely froze and split over winter. Shut it off and call us to repair the damaged section and the faucet." },
  ],
  outbound: { url: "https://www.familyhandyman.com/project/winterize-outdoor-faucets/", anchor: "winterizing outdoor plumbing", lead: "This guide to", tail: "covers the fall steps that keep an outdoor faucet from bursting." },
  related: { slug: "frozen-pipe-repair-westchester-ny", anchor: "repairing a pipe that froze over winter", lead: "If the spigot froze and split the line behind it, that becomes", tail: "which we handle too." },
});

services.push({
  slug: "water-softener-installation-westchester-ny", canonical: "Water Softener Installation", parent: "plumber",
  tier: 3, type: "install",
  title: T("Water Softener Installation"),
  metaDesc: "Water softener installation in Westchester County, NY. Hard water damages pipes and appliances — a softener protects them and improves your water. Call to learn more.",
  h1: "Water Softener Installation in Westchester County, NY",
  subhead: "Hard water quietly shortens the life of your pipes, water heater, and appliances. A softener protects all of it — and your skin and dishes notice too.",
  intro: [
    "Plenty of homes in the outer parts of Westchester run on well water or naturally hard municipal water, and hard water is hard on a home: scale in the pipes, a water heater that wears out early, spotty dishes, and dry skin. A water softener addresses the cause.",
    "We install water softeners sized to your home and water, so you get the benefits without oversizing or wasting salt.",
  ],
  sections: [
    { h2: "When to consider a water softener", blocks: [
      { p: "Telltale hard-water signs include white scale on faucets and fixtures, spotty glassware, soap that won't lather, dry skin and hair, and a water heater that fails sooner than it should. If your home is on a well or you've noticed scale building up, a softener is worth considering." },
    ]},
    { h2: "Choosing the right system", blocks: [
      { p: "Softener sizing depends on your water's hardness and your household's usage. We can assess your water and recommend a system that keeps up without over-cycling. We'll also talk through the trade-offs honestly, including maintenance and salt use." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We install the softener at the right point in your plumbing so it treats the water going through the home, make the connections properly, and set it up for your water's hardness. We test that it's working and walk you through the simple upkeep before we leave." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the system and your plumbing setup. A softener pays back over time by protecting your water heater, pipes, and appliances from scale. We provide upfront pricing." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Softeners need periodic salt and an occasional check. We set yours up and show you the routine, so it quietly does its job and keeps scale out of your home's plumbing." },
    ]},
  ],
  faqs: [
    { q: "How do I know if I have hard water?", a: "Scale on fixtures, spotty dishes, soap that won't lather, and dry skin are the classic signs — common on well water in this area. We can test to confirm." },
    { q: "Is a softener worth it?", a: "If you have hard water, yes — it protects your water heater, pipes, and appliances from scale and improves everyday water quality." },
    { q: "How much maintenance does it need?", a: "Mainly keeping it supplied with salt and an occasional check. We'll show you the simple routine." },
    { q: "Where does it get installed?", a: "At the point where water enters the home's plumbing, so it treats the water going to your fixtures and appliances." },
    { q: "Will it help my water heater last longer?", a: "Yes. Reducing scale is one of the best things you can do for a water heater's lifespan, especially with hard water." },
  ],
  outbound: { url: "https://www.epa.gov/ground-water-and-drinking-water", anchor: "understanding your home's water", lead: "For homes on wells especially, the EPA's resources on", tail: "help you understand what's in your water and why treating it helps." },
  related: { slug: "water-filtration-system-installation-westchester-ny", anchor: "adding water filtration too", lead: "If water quality is a broader concern, pair a softener with", tail: "for cleaner drinking water." },
});

services.push({
  slug: "water-filtration-system-installation-westchester-ny", canonical: "Water Filtration System Installation", parent: "plumber",
  tier: 3, type: "install",
  title: T("Water Filtration System Installation"),
  metaDesc: "Water filtration system installation in Westchester County, NY. Cleaner, better-tasting water throughout your home, installed by a licensed plumber. Call to learn more.",
  h1: "Water Filtration System Installation in Westchester County, NY",
  subhead: "Better-tasting, cleaner water throughout the house starts with the right filtration system, installed and sized correctly.",
  intro: [
    "Whether you're on a private well or municipal water, filtration can improve how your water tastes, smells, and performs. From sediment and chlorine taste to specific concerns on well water, the right system makes a daily difference you notice at every tap.",
    "We install water filtration systems suited to your water and your goals, so you're solving the actual issue rather than buying more filter than you need.",
  ],
  sections: [
    { h2: "When to consider filtration", blocks: [
      { p: "If your water tastes or smells off, leaves sediment, or you're on a well and want peace of mind about quality, filtration is worth looking at. It's also popular simply for better-tasting drinking water and cleaner-feeling showers." },
    ]},
    { h2: "Choosing the right system", blocks: [
      { p: "The right system depends on what's actually in your water and whether you want whole-home treatment or point-of-use at the kitchen. We can help you identify the concern first — testing where it makes sense — so the system you install targets the real issue." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We install the system at the correct point in your plumbing — whole-home at the main, or under-sink for drinking water — make the connections properly, and confirm it's working. We show you how and when to change filters before we go." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the type of system, whether it's whole-home or point-of-use, and your plumbing. We match the system to your actual need rather than overselling, and provide upfront pricing." },
    ]},
    { h2: "Keeping it running", blocks: [
      { p: "Filtration systems need periodic filter changes on a schedule based on the type and your usage. We set yours up and explain the routine so your water stays clean and the system keeps performing." },
    ]},
  ],
  faqs: [
    { q: "Do I need whole-home or under-sink filtration?", a: "It depends on your goal. Whole-home treats all your water; under-sink focuses on drinking water. We'll help you pick based on your concern and budget." },
    { q: "Should I test my water first?", a: "Where it makes sense, yes — knowing what's actually in your water means the system targets the real issue rather than guessing." },
    { q: "How often do filters need changing?", a: "It depends on the system and your usage. We set the schedule and show you how, so it's easy to keep up." },
    { q: "Will it improve taste?", a: "Usually noticeably — reducing chlorine taste and sediment is one of the most common reasons people install filtration." },
    { q: "Is this useful on well water?", a: "Often, yes. Wells can carry sediment and other concerns; the right filtration addresses them. Testing first helps target it." },
  ],
  outbound: { url: "https://www.epa.gov/ground-water-and-drinking-water/protect-your-homes-water", anchor: "protecting your home's water quality", lead: "The EPA's guidance on", tail: "is a good starting point for deciding what, if anything, to filter." },
  related: { slug: "water-softener-installation-westchester-ny", anchor: "softening hard water as well", lead: "If scale is part of the problem, filtration pairs well with", tail: "for a complete solution." },
});

services.push({
  slug: "low-water-pressure-repair-westchester-ny", canonical: "Low Water Pressure Repair", parent: "plumber",
  tier: 3, type: "repair",
  title: T("Low Water Pressure Repair"),
  metaDesc: "Low water pressure repair in Westchester County, NY. Weak flow at one fixture or the whole house? We find the real cause and restore proper pressure. Call us today.",
  h1: "Low Water Pressure Repair in Westchester County, NY",
  subhead: "Weak water pressure is more than annoying — it often points to a real problem. We find the cause and restore proper flow.",
  intro: [
    "A shower that trickles or a faucet that can't fill a pot quickly is a daily frustration, but low water pressure is usually a symptom of something specific — a clogged aerator, a failing pressure regulator, corroded pipes, or a hidden leak. Guessing wastes money; diagnosing solves it.",
    "We track down the real cause of low water pressure and fix it, whether it affects one fixture or the whole house.",
  ],
  sections: [
    { h2: "Signs and patterns to notice", blocks: [
      { p: "Where the low pressure shows up tells us a lot:" },
      { checklist: [
        "One fixture weak (often a clogged aerator or valve)",
        "The whole house weak (regulator, main line, or corrosion)",
        "Only hot water weak (water heater or its connections)",
        "Pressure that's dropped gradually over years (buildup)",
        "Pressure that dropped suddenly (a possible leak or break)",
      ]},
    ]},
    { h2: "What causes low pressure here", blocks: [
      { p: "In older Westchester homes, corroded galvanized pipe narrowing from the inside is a leading cause of whole-house pressure loss. Others include a failing pressure regulator, mineral buildup from hard water, a partially closed valve, or a hidden leak bleeding off pressure. The pattern points us to the culprit." },
    ]},
    { h2: "What to do before you call", blocks: [
      { p: "Check whether it's one fixture or many, and clean the aerator on a weak faucet — mineral buildup is a common, simple cause. Make sure the main and fixture shut-offs are fully open. If the whole house is weak or pressure dropped suddenly, that's worth a call." },
    ]},
    { h2: "How we fix it", blocks: [
      { p: "We diagnose based on the pattern — testing pressure, checking the regulator, inspecting for corrosion or a leak. Then we fix the actual cause: clearing or replacing a fixture part, adjusting or replacing the regulator, or addressing corroded pipe. We restore proper flow rather than masking the symptom." },
      { outbound: true },
    ]},
    { h2: "When to call a pro", blocks: [
      { p: "If cleaning aerators and checking valves doesn't restore pressure, or the whole house is affected, it's time to call — whole-house pressure loss usually means a regulator, corrosion, or leak that needs proper diagnosis." },
    ]},
  ],
  faqs: [
    { q: "Why is only one faucet weak?", a: "Usually a clogged aerator or a partly closed valve at that fixture — often a quick fix. Try cleaning the aerator first." },
    { q: "Why is my whole house low on pressure?", a: "Common causes are a failing pressure regulator, corroded old pipe, or a hidden leak. The pattern helps us pinpoint it." },
    { q: "Can old pipes cause low pressure?", a: "Yes. Galvanized pipe corrodes and narrows from the inside over decades, choking flow. It's common in older homes here." },
    { q: "Is low pressure a sign of a leak?", a: "It can be, especially if it dropped suddenly. We check for leaks as part of diagnosing whole-house pressure loss." },
    { q: "Can you restore my original pressure?", a: "Usually, once we fix the real cause — whether that's a part, the regulator, or a section of corroded pipe." },
  ],
  outbound: { url: "https://www.epa.gov/watersense", anchor: "how efficient fixtures affect flow", lead: "Sometimes weak flow is really a clogged efficient fixture — the EPA's", tail: "information helps you tell good design from a real pressure problem." },
  related: { slug: "repiping-westchester-ny", anchor: "repiping to cure corrosion-choked flow", lead: "When corroded old pipe is the culprit throughout, the lasting fix is", tail: "rather than chasing pressure fixture by fixture." },
});

services.push({
  slug: "sink-installation-westchester-ny", canonical: "Sink Installation", parent: "plumber",
  tier: 3, type: "install",
  title: T("Sink Installation"),
  metaDesc: "Sink installation in Westchester County, NY. Kitchen and bathroom sinks installed with clean, leak-free supply and drain connections by a licensed plumber. Call us.",
  h1: "Sink Installation in Westchester County, NY",
  subhead: "A new sink updates a kitchen or bath, but the plumbing underneath is what keeps it dry. We handle the drain and supply connections right.",
  intro: [
    "Installing a sink is about more than dropping it in place — the drain, trap, and supply connections all have to be right, or you get leaks in the cabinet below that quietly ruin it. Done properly, a new sink is a clean, leak-free upgrade.",
    "We install kitchen and bathroom sinks of all types, handling the connections so everything drains and seals the way it should.",
  ],
  sections: [
    { h2: "When to consider a new sink", blocks: [
      { p: "Cracks, chronic leaks, staining, or a sink that's part of a kitchen or bath refresh are the usual reasons. Switching styles — to an undermount, a deeper basin, or a farmhouse sink — is also common, and we'll confirm your counter and plumbing can accommodate it." },
    ]},
    { h2: "Choosing the right sink", blocks: [
      { p: "Sink size, mounting style, and number of faucet holes all have to work with your counter and existing plumbing. We help you pick something that fits and functions, and flag anything that would need extra work, like relocating the drain." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We remove the old sink, prep the opening, and set the new one properly sealed. We connect the drain, trap, and supply lines, replacing worn shut-offs if needed, and test everything for smooth drainage and no leaks in the cabinet below before finishing." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the sink, whether the drain location or shut-offs need work, and the counter type. We give upfront pricing after seeing the setup." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "Keep an eye under the cabinet now and then for any sign of a drip, reseal around the edge if the caulk ages, and clear a slow drain early. A well-installed sink stays dry and reliable for years." },
    ]},
  ],
  faqs: [
    { q: "Can you install an undermount or farmhouse sink?", a: "Yes, though those can need extra support or adjustments. We'll confirm your counter and plumbing can handle the style before you buy." },
    { q: "Will you connect the faucet and disposal too?", a: "Yes — we can install the faucet, connect a disposal, and make the drain and supply connections as part of the job." },
    { q: "How do you prevent leaks under the sink?", a: "By connecting the drain, trap, and supply properly and leak-testing before finishing. The cabinet stays dry." },
    { q: "Can you move the drain for a new layout?", a: "Sometimes, depending on the existing plumbing. We'll assess it and tell you what's practical." },
    { q: "How long does it take?", a: "A straightforward sink swap is usually a couple of hours. We give you a clear estimate upfront." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/bathroom-faucets", anchor: "efficient sink fixtures", lead: "While you're updating the sink, the EPA's guide to", tail: "is worth a look for the faucet that goes with it." },
  related: { slug: "kitchen-plumbing-remodeling-westchester-ny", anchor: "a full kitchen plumbing update", lead: "A new sink often comes with", tail: "which we can handle together." },
});

services.push({
  slug: "kitchen-plumbing-remodeling-westchester-ny", canonical: "Kitchen Plumbing Remodeling", parent: "plumber",
  tier: 3, type: "install",
  title: T("Kitchen Plumbing Remodeling"),
  metaDesc: "Kitchen plumbing remodeling in Westchester County, NY. Sink, dishwasher, disposal, and supply/drain updates for your kitchen project, done cleanly and reliably. Call us.",
  h1: "Kitchen Plumbing Remodeling in Westchester County, NY",
  subhead: "A kitchen remodel lives or dies on the plumbing behind it. We handle the sink, appliances, and lines so your new kitchen just works.",
  intro: [
    "A kitchen remodel is one of the biggest projects a homeowner takes on, and the plumbing is at the heart of it — the sink, dishwasher, disposal, pot filler, and the supply and drain lines feeding them all. Getting that right is what makes the finished kitchen a joy rather than a headache.",
    "We handle the plumbing side of kitchen remodels, coordinating with your project so the new layout is connected properly and built to last.",
  ],
  sections: [
    { h2: "When to update kitchen plumbing", blocks: [
      { p: "Any time you're remodeling, moving the sink or appliances, or opening the walls, it's the moment to update aging supply and drain lines while they're accessible. It's also worth it if you've had recurring leaks, slow drains, or want to add a feature like a pot filler or a second sink." },
    ]},
    { h2: "Planning the layout", blocks: [
      { p: "Moving a sink or dishwasher depends on where the drains and supply lines can practically go. We look at the existing plumbing and your plan and tell you honestly what's straightforward and what would be a larger job, so your design is grounded in what's actually feasible." },
    ]},
    { h2: "Our remodeling process", blocks: [
      { p: "We coordinate with your schedule and other trades, update and route the supply and drain lines, and connect the sink, faucet, disposal, dishwasher, and any other fixtures cleanly. We test everything under real use and keep the work area tidy throughout." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "The plumbing portion depends on whether fixtures are moving, how much line needs updating, and what the walls reveal. We give upfront pricing and flag surprises before charging ahead." },
    ]},
    { h2: "Keeping it trouble-free", blocks: [
      { p: "Watch under the sink for drips after the project settles in, keep grease out of the drain, and address a slow drain or running fixture early. A well-plumbed kitchen should be reliable for many years." },
    ]},
  ],
  faqs: [
    { q: "Do you do the whole kitchen remodel?", a: "We handle the plumbing — sink, appliances, and the supply and drain lines — and coordinate with your contractor and cabinet installer on the rest." },
    { q: "Can I move my sink to the island?", a: "Sometimes, depending on where the drain and vent can go. An island sink needs proper venting; we'll tell you if it's practical." },
    { q: "Should I update the pipes during the remodel?", a: "Yes, if they're old — doing it while walls and cabinets are out is far cheaper than later, and it prevents future leaks." },
    { q: "Will you connect my dishwasher and disposal?", a: "Yes, both, along with the sink and faucet, as part of the kitchen plumbing work." },
    { q: "How long does the plumbing take?", a: "It depends on scope and whether fixtures move. We give you a clear timeline as part of the upfront pricing." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/kitchen", anchor: "efficient kitchen fixtures", lead: "As you choose new fixtures, the EPA's guidance on", tail: "helps trim water use in the room that uses a lot of it." },
  related: { slug: "sink-installation-westchester-ny", anchor: "installing the new kitchen sink", lead: "The centerpiece is usually", tail: "which we set leak-free as part of the project." },
});

services.push({
  slug: "commercial-plumbing-services-westchester-ny", canonical: "Commercial Plumbing Services", parent: "plumber",
  tier: 2, type: "service",
  title: T("Commercial Plumbing Services"),
  metaDesc: "Commercial plumbing services in Westchester County, NY for small businesses. Reliable repairs, fixtures, and drains that keep your doors open. Prompt, upfront service. Call us.",
  h1: "Commercial Plumbing Services in Westchester County, NY",
  subhead: "For a small business, a plumbing problem means lost hours and unhappy customers. We keep your doors open with prompt, reliable service.",
  intro: [
    "When plumbing fails at a business, it's not just an inconvenience — it can shut you down for the day and send customers elsewhere. Small businesses around Westchester need a plumber who understands that and responds quickly.",
    "We provide light commercial plumbing for offices, shops, cafés, and other small businesses: repairs, fixtures, drains, and the everyday plumbing that keeps you running.",
  ],
  sections: [
    { h2: "What our commercial service covers", blocks: [
      { p: "We handle the plumbing a small business relies on: restroom fixtures and repairs, kitchen and utility drains, water heaters, leaks, and the fixtures your space needs. We work with you to minimize downtime and disruption to your customers and staff." },
    ]},
    { h2: "Why prompt service matters for business", blocks: [
      { p: "A backed-up restroom or a leak in a retail space is a direct hit to your operation and your reputation. Fast, reliable response keeps a small problem from becoming a closed sign on the door. That's why we treat business calls with the urgency they deserve." },
    ]},
    { h2: "How we work with businesses", blocks: [
      { p: "We schedule around your hours where we can, keep the work area clean and safe for customers, and give you upfront pricing so plumbing doesn't blow a hole in your budget. We're a local small business ourselves, so we get what's at stake for yours." },
      { outbound: true },
    ]},
    { h2: "Local factors for Westchester businesses", blocks: [
      { p: "Many commercial spaces here are in older buildings with aging plumbing, and some outer-area businesses are on septic or well systems. We know the local building stock and tailor our work to what your particular space actually has." },
    ]},
    { h2: "Keeping your plumbing reliable", blocks: [
      { p: "For a business, staying ahead of problems is worth it — a periodic check of fixtures, drains, and water heaters heads off the emergency that would cost you a day of business. We're glad to help you keep things running smoothly." },
    ]},
  ],
  faqs: [
    { q: "Do you work with small businesses?", a: "Yes — light commercial plumbing for offices, shops, cafés, and similar spaces is a core part of what we do." },
    { q: "Can you work around my business hours?", a: "We schedule to minimize disruption, including off-peak times where we can, so your customers and staff aren't affected." },
    { q: "How fast can you respond to a business emergency?", a: "We treat business calls with urgency — a plumbing problem that shuts you down is a priority, and we respond as fast as we can." },
    { q: "Do you handle commercial restrooms and kitchens?", a: "Yes — fixtures, drains, water heaters, grease traps, and the everyday plumbing these spaces need." },
    { q: "Is pricing upfront for commercial work?", a: "Always. We assess the job and give you clear pricing before starting, so it fits your budget." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/commercial-buildings", anchor: "water efficiency for businesses", lead: "For businesses watching costs, the EPA's resources on", tail: "show where efficient plumbing saves money over time." },
  related: { slug: "grease-trap-cleaning-westchester-ny", anchor: "grease trap service for your kitchen", lead: "If you run a kitchen, don't forget", tail: "as part of keeping the business running." },
});

services.push({
  slug: "plumbing-inspection-westchester-ny", canonical: "Plumbing Inspection", parent: "plumber",
  tier: 2, type: "diagnostic",
  title: T("Plumbing Inspection"),
  metaDesc: "Plumbing inspection in Westchester County, NY. Buying a home or want peace of mind? We check your whole plumbing system and give you an honest report. Call to book.",
  h1: "Plumbing Inspection in Westchester County, NY",
  subhead: "Whether you're buying a home or just want peace of mind, a thorough plumbing inspection tells you what's sound and what needs attention.",
  intro: [
    "Plumbing problems are far cheaper to catch early. A thorough inspection gives you an honest picture of your system's condition — what's fine, what's aging, and what needs attention now — before a small issue becomes a flooded basement.",
    "We inspect home plumbing systems throughout Westchester, which is especially valuable for buyers looking at an older home where the plumbing's condition is a real question mark.",
  ],
  sections: [
    { h2: "What a plumbing inspection covers", blocks: [
      { p: "We check the visible and accessible plumbing throughout the home: supply lines, drains, fixtures, water heater, shut-off valves, and signs of past or present leaks. Where useful, we can camera a sewer line to assess the part you can't see. You get a clear, honest rundown of what we find." },
    ]},
    { h2: "When you need an inspection", blocks: [
      { p: "Before buying a home is the big one — an older Westchester house can have expensive surprises in the plumbing, and knowing before you close is worth a lot. It's also smart for a home you've owned a while, before a remodel, or simply for peace of mind if you've had recurring issues." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We walk the home systematically, checking each part of the system and testing where appropriate. We note the condition and age of key components, flag anything that needs attention, and explain it in plain language — not a scare tactic, just an honest picture you can act on." },
      { outbound: true },
    ]},
    { h2: "What we watch for locally", blocks: [
      { p: "In this area we pay attention to aging galvanized or cast-iron pipe, water heaters near the end of their life, sewer lines vulnerable to tree roots, and the freeze-prone spots that cause winter bursts. Knowing the local housing stock means our findings are grounded in what actually goes wrong here." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "You get an honest summary and, if anything needs work, clear priorities and upfront pricing — what's urgent, what can wait, and what's just worth watching. If the system's in good shape, we'll happily tell you that too." },
    ]},
  ],
  faqs: [
    { q: "Should I get a plumbing inspection before buying a home?", a: "For an older Westchester home, absolutely. Plumbing surprises are expensive, and knowing the system's real condition before closing is well worth it." },
    { q: "What do you check?", a: "Supply lines, drains, fixtures, the water heater, shut-off valves, and signs of leaks — plus a sewer camera where useful. We give you an honest report." },
    { q: "Will you try to sell me repairs I don't need?", a: "No. We give you an honest picture with clear priorities. If something's fine, we say so — a clean bill is a perfectly good result." },
    { q: "How long does an inspection take?", a: "It depends on the home's size, typically a couple of hours. We'll give you a sense when you book." },
    { q: "Do you inspect the sewer line too?", a: "We can, with a camera — highly recommended for older homes where the buried line's condition is a real unknown." },
  ],
  outbound: { url: "https://www.nachi.org", anchor: "what a thorough home inspection includes", lead: "A plumbing inspection complements a full home inspection — the resources at", tail: "outline what a complete look at a house should cover." },
  related: { slug: "sewer-camera-inspection-westchester-ny", anchor: "adding a sewer camera inspection", lead: "For older homes we often recommend", tail: "to check the one part you can't see." },
});

services.push({
  slug: "appliance-hook-up-westchester-ny", canonical: "Appliance Hook-Up", parent: "plumber",
  tier: 3, type: "install",
  title: T("Appliance Hook-Up"),
  metaDesc: "Appliance hook-up in Westchester County, NY. Dishwashers, washing machines, ice makers, and more connected safely and leak-free by a licensed plumber. Call to schedule.",
  h1: "Appliance Hook-Up in Westchester County, NY",
  subhead: "A new appliance is only as good as its connections. We hook up dishwashers, washers, ice makers, and more — safely and leak-free.",
  intro: [
    "A new dishwasher, washing machine, or refrigerator with an ice maker needs proper water connections, and a rushed hook-up is a common source of slow leaks that damage floors and cabinets before anyone notices. Getting it connected right the first time prevents all of that.",
    "We handle appliance water hook-ups cleanly and correctly, so your new appliance works and stays leak-free.",
  ],
  sections: [
    { h2: "When you need a professional hook-up", blocks: [
      { p: "Any appliance that connects to water — dishwasher, washing machine, refrigerator ice maker, some water filtration units — benefits from a proper hook-up, especially if new supply or drain connections are needed or the old shut-off valves are aged and stiff." },
    ]},
    { h2: "Choosing the right connections", blocks: [
      { p: "Quality supply lines and working shut-off valves matter more than people think — a cheap braided line or a seized valve is exactly what fails later. We use solid connections and update worn shut-offs so the hook-up holds up." },
    ]},
    { h2: "Our hook-up process", blocks: [
      { p: "We connect the water supply and drain as the appliance requires, replace worn shut-off valves and supply lines where needed, and confirm proper operation. We check carefully for leaks at every connection before we consider the job done." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the appliance and whether new connections or valves are needed. Most hook-ups are quick, with upfront pricing before we start." },
    ]},
    { h2: "Keeping it leak-free", blocks: [
      { p: "Check behind and under a water-connected appliance now and then for any sign of a drip, and replace an aging washing-machine hose before it bursts — a classic cause of a flooded laundry room. Small attention prevents the big mess." },
    ]},
  ],
  faqs: [
    { q: "Can you hook up my new dishwasher?", a: "Yes — dishwashers, washing machines, ice makers, and other water-connected appliances. We handle the supply and drain connections leak-free." },
    { q: "Do you replace old shut-off valves during hook-up?", a: "If they're stiff or corroded, yes. A working shut-off is important, and it's the ideal time to update it." },
    { q: "Why not just do it myself?", a: "You can, but improper connections are a common source of slow leaks that damage floors and cabinets. A proper hook-up prevents that." },
    { q: "Should I replace the washing machine hoses?", a: "If they're old rubber ones, yes — they're a classic burst risk. We can install sturdier braided hoses during the hook-up." },
    { q: "How long does it take?", a: "Most hook-ups are quick, often under an hour. We'll confirm when we see the setup." },
  ],
  outbound: { url: "https://www.energystar.gov", anchor: "efficient home appliances", lead: "If you're shopping for the appliance itself, ENERGY STAR's ratings for", tail: "help you pick one that saves water and energy." },
  related: { slug: "laundry-room-plumbing-westchester-ny", anchor: "laundry room plumbing setup", lead: "For a washer in particular, see our", tail: "for the full connection and drainage picture." },
});

services.push({
  slug: "rainwater-tank-installation-westchester-ny", canonical: "Rainwater Tank Installation", parent: "plumber",
  tier: 3, type: "install",
  title: T("Rainwater Tank Installation"),
  metaDesc: "Rainwater tank installation in Westchester County, NY. Capture rainwater for outdoor use and cut your water bill with a properly plumbed collection system. Call to learn more.",
  h1: "Rainwater Tank Installation in Westchester County, NY",
  subhead: "Capturing rainwater for your garden and outdoor use is a smart way to save water and money. We plumb the system so it actually works.",
  intro: [
    "Collecting rainwater is a practical way to cut your water use for gardens, lawns, and other outdoor needs — and Westchester gets plenty of rain to capture. But a rainwater system only pays off if it's plumbed properly, with the right connections and overflow handling.",
    "We install and connect rainwater collection tanks so the system captures, stores, and delivers water reliably.",
  ],
  sections: [
    { h2: "When to consider a rainwater tank", blocks: [
      { p: "If you water a garden or lawn regularly, want to trim your water bill, or simply like the idea of using what falls on your roof, a rainwater tank is worth considering. It's especially appealing for larger properties with real outdoor water demand." },
    ]},
    { h2: "Choosing the right setup", blocks: [
      { p: "Tank size should match your roof's collection potential and how you'll use the water. We help you plan the placement, connection to your gutters and downspouts, and an overflow route that protects your foundation, so the system fits your property." },
    ]},
    { h2: "Our installation process", blocks: [
      { p: "We connect the tank to your gutter and downspout system, install the necessary plumbing to draw water for outdoor use, and set up proper overflow handling so excess water is directed safely away from the house. We test that it collects and delivers as intended." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on the tank size, placement, and how the plumbing connects to your gutters and outdoor spigots. We provide upfront pricing after planning the setup with you." },
    ]},
    { h2: "Keeping it working", blocks: [
      { p: "Keep gutters and the tank inlet clear of leaves, check the overflow route stays clear, and drain or protect the system before hard winter freezes. A little seasonal upkeep keeps the water flowing." },
    ]},
  ],
  faqs: [
    { q: "What can I use collected rainwater for?", a: "Outdoor uses like watering gardens and lawns are the common ones. We plumb the system for reliable outdoor delivery." },
    { q: "How big a tank do I need?", a: "It depends on your roof area and how much water you'll use. We help you size it to your property and needs." },
    { q: "Where does the overflow go?", a: "We set up overflow handling that directs excess water safely away from your foundation — an important part of doing it right." },
    { q: "Does it need winter protection?", a: "Yes, in this climate. We'll show you how to drain or protect the system before hard freezes so it isn't damaged." },
    { q: "Will it lower my water bill?", a: "For outdoor water use, it can — you're using captured rain instead of treated tap water for the garden and lawn." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/water-recycling-and-reuse", anchor: "capturing and reusing water at home", lead: "The EPA's information on", tail: "explains the benefits of collecting rainwater for outdoor use." },
  related: { slug: "outdoor-faucet-repair-westchester-ny", anchor: "your outdoor faucets and spigots", lead: "A rainwater system often ties into", tail: "so it's worth having those in good shape too." },
});

services.push({
  slug: "laundry-room-plumbing-westchester-ny", canonical: "Laundry Room Plumbing", parent: "plumber",
  tier: 3, type: "install",
  title: T("Laundry Room Plumbing"),
  metaDesc: "Laundry room plumbing in Westchester County, NY. Washer connections, drains, and utility sinks installed and repaired to prevent leaks and backups. Call to schedule.",
  h1: "Laundry Room Plumbing in Westchester County, NY",
  subhead: "The laundry room is a common source of hidden leaks and backups. We set up the connections and drainage so it stays dry and reliable.",
  intro: [
    "The laundry room does heavy plumbing duty — a washing machine moves a lot of water fast — and it's a frequent source of trouble: burst supply hoses, slow or backing-up drains, and utility sink leaks. Setting it up properly keeps a workhorse space from becoming a water-damage risk.",
    "We handle laundry room plumbing: washer connections, drains, and utility sinks, installed and repaired so everything drains and stays leak-free.",
  ],
  sections: [
    { h2: "When laundry plumbing needs attention", blocks: [
      { p: "Slow or backing-up washer drains, old rubber supply hoses at risk of bursting, a leaking utility sink, or setting up a laundry room in a new spot are all reasons to call. If your washer hoses are the original rubber ones, replacing them proactively prevents a classic flood." },
    ]},
    { h2: "Choosing the right setup", blocks: [
      { p: "A proper laundry setup needs solid supply connections, a drain that can handle the washer's fast discharge without backing up, and ideally sturdy braided hoses and accessible shut-offs. We make sure the drainage is up to the job so you're not mopping up after every wash." },
    ]},
    { h2: "Our process", blocks: [
      { p: "We connect the washer supply and drain properly, install or repair a utility sink if you have one, and replace aging hoses and shut-offs. We check that the drain keeps up with the washer's discharge and confirm there are no leaks before finishing." },
      { outbound: true },
    ]},
    { h2: "Cost factors", blocks: [
      { p: "Cost depends on what's needed — a simple hose-and-valve update or a full setup with new drainage. We provide upfront pricing after seeing the space." },
    ]},
    { h2: "Keeping it leak-free", blocks: [
      { p: "Replace washer hoses every few years, shut the washer's water off if you'll be away for a while, and keep an eye on the drain for slow discharge. These small habits prevent the laundry-room floods that catch people off guard." },
    ]},
  ],
  faqs: [
    { q: "Why does my washer drain back up?", a: "Usually a partial clog or a drain that can't keep up with the washer's fast discharge. We clear it and make sure the drainage is properly sized." },
    { q: "Should I replace my washing machine hoses?", a: "If they're old rubber, yes — burst washer hoses are a classic cause of laundry-room floods. Braided steel hoses are far safer." },
    { q: "Can you set up a laundry room in a new location?", a: "Often, depending on where supply and drain lines can go. We'll assess the spot and tell you what's practical." },
    { q: "Can you install a utility sink?", a: "Yes — we install and connect utility sinks as part of laundry room plumbing." },
    { q: "How do I prevent a laundry flood while I'm away?", a: "Shut off the washer's water supply valves when you'll be gone a while, and keep the hoses in good shape. Simple and effective." },
  ],
  outbound: { url: "https://www.energystar.gov", anchor: "efficient washing machines", lead: "If you're replacing the washer too, ENERGY STAR's ratings for", tail: "point to models that use less water and energy." },
  related: { slug: "appliance-hook-up-westchester-ny", anchor: "connecting the washing machine itself", lead: "For the washer connection specifically, see our", tail: "which we do leak-free." },
});

services.push({
  slug: "plumbing-maintenance-westchester-ny", canonical: "Plumbing Maintenance", parent: "plumber",
  tier: 3, type: "service",
  title: T("Plumbing Maintenance"),
  metaDesc: "Plumbing maintenance in Westchester County, NY. Regular checkups catch small problems before they flood your home. Protect your plumbing year-round. Call to schedule.",
  h1: "Plumbing Maintenance in Westchester County, NY",
  subhead: "The cheapest plumbing repair is the one you prevent. Regular maintenance catches small problems before they become expensive emergencies.",
  intro: [
    "Most plumbing disasters start as small, quiet problems — a drip, a bit of corrosion, a water heater beginning to fail. Regular maintenance catches those while they're cheap to fix, instead of after they've flooded a basement or left you without hot water.",
    "We provide plumbing maintenance for Westchester homes, checking the system, catching early warning signs, and keeping everything running the way it should.",
  ],
  sections: [
    { h2: "What plumbing maintenance covers", blocks: [
      { p: "A maintenance visit checks the things that quietly fail: fixtures and connections for drips, the water heater's condition, shut-off valves, drains for early signs of buildup, and any spots prone to trouble in your particular home. We flag what needs attention now and what to keep an eye on." },
    ]},
    { h2: "Why regular maintenance pays off", blocks: [
      { p: "A twenty-minute fix on a worn part today prevents the burst, flood, or failure that costs far more tomorrow. Maintenance also extends the life of your water heater and fixtures and gives you confidence that your shut-offs work — which matters the day you actually need them." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We work through the home systematically, checking each part of the system, testing what should be tested, and noting the condition of key components. You get a plain-language summary of what's healthy, what needs attention, and what's simply worth watching — with upfront pricing on anything you choose to address." },
      { outbound: true },
    ]},
    { h2: "Local factors worth timing", blocks: [
      { p: "In this climate, timing matters: a fall check to protect against winter freezes and a spring check on your sump pump before the heavy rains are two of the highest-value maintenance moments for a Westchester home. We can help you time it to the seasons that cause the most trouble here." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "If everything's in good shape, that's exactly what we'll tell you. If something needs attention, you'll have clear priorities and honest pricing — no pressure, just a plan to keep your plumbing trouble-free." },
    ]},
  ],
  faqs: [
    { q: "Is plumbing maintenance really worth it?", a: "Yes — catching a small problem early is far cheaper than the emergency it becomes. Maintenance also extends the life of your water heater and fixtures." },
    { q: "How often should I have my plumbing checked?", a: "Once a year is a good baseline for most homes, ideally timed to the seasons — fall for freeze protection, spring for the sump pump." },
    { q: "What do you check during maintenance?", a: "Fixtures, connections, the water heater, shut-off valves, drains, and any trouble-prone spots in your home. You get an honest summary." },
    { q: "Will you pressure me into repairs?", a: "No. We give you clear priorities and honest pricing. If everything's fine, we'll tell you so." },
    { q: "When's the best time for a maintenance visit?", a: "Fall to guard against winter freezes, and spring to check the sump pump before heavy rains — the two highest-value times here." },
  ],
  outbound: { url: "https://www.epa.gov/watersense/fix-leak-week", anchor: "catching leaks before they grow", lead: "Regular checks line up with the EPA's message on", tail: "which pays off in both water saved and damage avoided." },
  related: { slug: "plumbing-inspection-westchester-ny", anchor: "a full plumbing inspection", lead: "For a deeper one-time assessment, see", tail: "which goes beyond routine maintenance." },
});

services.push({
  slug: "backflow-testing-westchester-ny", canonical: "Backflow Testing", parent: "plumber",
  tier: 3, type: "diagnostic",
  title: T("Backflow Testing"),
  metaDesc: "Backflow testing in Westchester County, NY. Protect your drinking water from contamination with proper backflow prevention testing and repair. Call to schedule your test.",
  h1: "Backflow Testing in Westchester County, NY",
  subhead: "Backflow prevention keeps contaminated water from flowing back into your clean supply. We test and service the devices that protect your drinking water.",
  intro: [
    "Backflow is when water flows backward through your plumbing — potentially pulling contaminants into your clean drinking water supply. Backflow prevention devices stop that, and they need periodic testing to confirm they're actually working.",
    "We test and service backflow prevention devices for homes and small businesses around Westchester, keeping your water supply protected and your system compliant.",
  ],
  sections: [
    { h2: "What backflow testing is", blocks: [
      { p: "A backflow preventer is a device that ensures water only flows one way — out to your fixtures, never back toward the main supply. Testing verifies the device still holds properly. Over time seals and internal parts wear, so a device that passed a few years ago may not today, which is why periodic testing exists." },
    ]},
    { h2: "When you need it", blocks: [
      { p: "Homes and businesses with irrigation systems, certain commercial setups, or specific fixtures often have backflow preventers that require regular testing — sometimes on an annual schedule required locally. If you have one installed, or you're not sure whether you need one, we can help you sort it out." },
    ]},
    { h2: "How the process works", blocks: [
      { p: "We test the backflow prevention device using proper testing equipment to confirm it holds pressure and prevents reverse flow as designed. If it passes, you have documentation that it's working. If it fails, we can repair or replace the device to restore protection." },
      { outbound: true },
    ]},
    { h2: "Why it protects your water", blocks: [
      { p: "The whole point is keeping contaminants — from irrigation, from a cross-connection, from a pressure change on the main — out of the water your household drinks. A working backflow preventer is a small device doing an important job, and testing is how you know it's still doing it." },
    ]},
    { h2: "What happens next", blocks: [
      { p: "You get the test result and, if needed, honest options to repair or replace a failing device with upfront pricing. If it passes, you have the documentation you need and peace of mind that your water is protected." },
    ]},
  ],
  faqs: [
    { q: "What is backflow and why does it matter?", a: "Backflow is water flowing backward through your plumbing, which can pull contaminants into your clean supply. A backflow preventer stops it, protecting your drinking water." },
    { q: "How often should a backflow device be tested?", a: "Often annually, and some setups are required to test on a set schedule locally. We can confirm what applies to your device." },
    { q: "What happens if my device fails the test?", a: "We can repair or replace it to restore protection, with upfront pricing. A failed device isn't protecting your water, so it's worth addressing." },
    { q: "Do I even have a backflow preventer?", a: "If you have irrigation or certain fixtures, likely yes. We can check and tell you whether you have one and whether it needs testing." },
    { q: "Do you provide test documentation?", a: "Yes. When a device passes, you get documentation confirming it's working, which is often required." },
  ],
  outbound: { url: "https://www.epa.gov/ground-water-and-drinking-water", anchor: "protecting drinking water from contamination", lead: "Backflow prevention is part of the bigger picture the EPA describes in", tail: "keeping the water at your tap safe to drink." },
  related: { slug: "plumbing-inspection-westchester-ny", anchor: "a broader check of your plumbing", lead: "Backflow testing pairs naturally with", tail: "for full peace of mind about your system." },
});

module.exports = { services };
