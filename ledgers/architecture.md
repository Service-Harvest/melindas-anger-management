# Site Architecture — Melinda's Anger Management

Source of truth for all phases after Phase 3. Approved at the Phase 3 checkpoint.

- **Business (physical / NAP):** Melinda's Anger Management, 1234 Main Street,
  Armonk, NY 10504 · +1 855-597-5391 · derek@hexorasystems.com
- **Domain:** hexorasystems.com
- **Primary GBP category:** Plumber (maps to homepage; no dedicated page)
- **Nav (fixed):** Home · Services · About · Contact (one header CTA: phone)

## Geo-target decision

**Selected target geo: Westchester County** — implemented as a **hybrid**, not a
find-and-replace. Target geo ("Westchester County" / "Westchester") goes in URLs,
title tags, H1s, and meta descriptions. The physical city (Armonk, NY) stays in
the NAP, `LocalBusiness` schema `address`, homepage subhead, About, Contact, and
body copy. The site reads as *"based in Armonk, serving Westchester County."*

| Candidate | Search volume | Head-term / natural usage | Competitive landscape | AI/LLM visibility | Reachable? |
|---|---|---|---|---|---|
| **Armonk** (literal city) | ~10/mo; "armonk plumber" & "plumbers in armonk ny" returned **no data** | Only "plumber armonk [ny]" registers at all | Local pack owned by Gleason Plumbing (45+ yrs, 4.9★/94) — entrenched incumbent | Too small to appear in LLM-mention dataset | Yes (home turf) but near-zero demand |
| **Westchester County** ✅ | **480/mo, identical across all 4 phrasings** (one real demand pool) | "plumber westchester", "westchester plumber", "…ny", "…county ny" all cluster | Fragmented — Westchester County Plumbers, ABS, Mr Unclog, Roto-Rooter, aggregators; no monolith. AI Overview present | Head term surfaces only gov/licensing domains; ChatGPT answer built from directories — **no plumber owns its own citation (gap)** | Yes — Armonk is in Westchester; county target contains all service areas |
| **Yonkers** (largest service area) | 720/mo (highest) | "plumber yonkers"/"yonkers plumber" register | Own competitive set; Mr. Rooter of Westchester based here | Present via directories | **No** — business is in Armonk (~15 mi north); cannot win Yonkers local pack; would imply false HQ |

**Why Westchester County wins:** highest *reachable* honest demand. Armonk has no
demand and a fortified incumbent; Yonkers has volume the business cannot capture in
local results without misrepresenting its location. Westchester County has
consistent, genuinely-named demand, contains Armonk + all six service areas, is
honest about location, and has a wide-open AI-answer space.

## Priority picks (homepage-linked, premium content) — 5 total

1. **Plumber** — primary GBP category → **homepage** (auto-included).
2. **Drainage Service** (category) — **manual override**.
3. **Water Heater Installation** (service) — **manual override**.
4. **Emergency Plumbing Repair** (service) — data+fit pick: LOW competition, CPC $62
   (high commercial intent), and emergency/same-day is a stated core USP.
5. **Drain Cleaning** (service) — data+fit pick: measurable volume, LOW competition,
   reinforces the drainage priority and the client's known strength.

(Full four-signal reasoning is in the Phase 3 checkpoint output / build-report.md.)

## Page inventory

**Standard pages:** `/` (Homepage), `/services` (Services hub), `/about`, `/contact`

**URL pattern for category/service pages:** `/[slug]-westchester-ny`

### Homepage `/`
- Target: Plumber + Westchester County + NY
- Title: *Plumber in Westchester County, NY | Melinda's Anger Management*
- H1 carries "Plumber" + Westchester County; subhead names Armonk (physical).
- Priority tier: **Tier 1**

### Secondary category pages (5)
| Page (URL) | Canonical name | Tier |
|---|---|---|
| /drainage-service-westchester-ny | Drainage Service | 1 (priority) |
| /septic-system-service-westchester-ny | Septic System Service | 2 |
| /gasfitter-westchester-ny | Gasfitter | 2 |
| /bathroom-remodeler-westchester-ny | Bathroom Remodeler | 2 |
| /water-damage-restoration-westchester-ny | Water Damage Restoration Service | 2 |

### Service pages (47), grouped by parent

**Under Drainage Service**
| URL | Canonical name | Tier |
|---|---|---|
| /drain-cleaning-westchester-ny | Drain Cleaning | 1 (priority) |
| /hydro-jetting-westchester-ny | Hydro Jetting | 3 |
| /sewer-line-repair-westchester-ny | Sewer Line Repair | 2 |
| /sewer-camera-inspection-westchester-ny | Sewer Camera Inspection | 3 |
| /grease-trap-cleaning-westchester-ny | Grease Trap Cleaning | 3 |

**Under Septic System Service**
| URL | Canonical name | Tier |
|---|---|---|
| /septic-tank-service-westchester-ny | Septic Tank Service | 3 |

**Under Gasfitter**
| URL | Canonical name | Tier |
|---|---|---|
| /gas-line-repair-westchester-ny | Gas Line Repair | 2 |
| /gas-water-heater-installation-westchester-ny | Gas Water Heater Installation | 3 |
| /boiler-installation-westchester-ny | Boiler Installation | 3 |

**Under Bathroom Remodeler**
| URL | Canonical name | Tier |
|---|---|---|
| /bathroom-plumbing-remodeling-westchester-ny | Bathroom Plumbing Remodeling | 2 |
| /toilet-installation-westchester-ny | Toilet Installation | 3 |
| /shower-installation-westchester-ny | Shower Installation | 3 |
| /bathtub-installation-westchester-ny | Bathtub Installation | 3 |
| /shower-valve-replacement-westchester-ny | Shower Valve Replacement | 3 |
| /urinal-installation-westchester-ny | Urinal Installation | 3 |

**Under Water Damage Restoration Service**
| URL | Canonical name | Tier |
|---|---|---|
| /leak-detection-westchester-ny | Leak Detection | 2 |
| /slab-leak-repair-westchester-ny | Slab Leak Repair | 3 |
| /burst-pipe-repair-westchester-ny | Burst Pipe Repair | 2 |
| /frozen-pipe-repair-westchester-ny | Frozen Pipe Repair | 3 |
| /sump-pump-installation-westchester-ny | Sump Pump Installation | 2 |
| /water-leak-sensor-installation-westchester-ny | Water Leak Sensor Installation | 3 |

**Under Plumber (primary — parent backlink points to homepage `/`)**
| URL | Canonical name | Tier |
|---|---|---|
| /emergency-plumbing-repair-westchester-ny | Emergency Plumbing Repair | 1 (priority) |
| /water-heater-installation-westchester-ny | Water Heater Installation | 1 (priority) |
| /tankless-water-heater-installation-westchester-ny | Tankless Water Heater Installation | 2 |
| /hot-water-system-repair-westchester-ny | Hot Water System Repair | 2 |
| /toilet-repair-westchester-ny | Toilet Repair | 3 |
| /pipe-repair-westchester-ny | Pipe Repair | 2 |
| /pipe-replacement-westchester-ny | Pipe Replacement | 3 |
| /repiping-westchester-ny | Repiping | 3 |
| /water-line-replacement-westchester-ny | Water Line Replacement | 3 |
| /water-main-repair-westchester-ny | Water Main Repair | 3 |
| /faucet-installation-westchester-ny | Faucet Installation | 3 |
| /garbage-disposal-repair-westchester-ny | Garbage Disposal Repair | 3 |
| /fixture-replacement-westchester-ny | Fixture Replacement | 3 |
| /outdoor-faucet-repair-westchester-ny | Outdoor Faucet Repair | 3 |
| /water-softener-installation-westchester-ny | Water Softener Installation | 3 |
| /water-filtration-system-installation-westchester-ny | Water Filtration System Installation | 3 |
| /low-water-pressure-repair-westchester-ny | Low Water Pressure Repair | 3 |
| /sink-installation-westchester-ny | Sink Installation | 3 |
| /kitchen-plumbing-remodeling-westchester-ny | Kitchen Plumbing Remodeling | 3 |
| /commercial-plumbing-services-westchester-ny | Commercial Plumbing Services | 2 |
| /plumbing-inspection-westchester-ny | Plumbing Inspection | 3 |
| /appliance-hook-up-westchester-ny | Appliance Hook-Up | 3 |
| /rainwater-tank-installation-westchester-ny | Rainwater Tank Installation | 3 |
| /laundry-room-plumbing-westchester-ny | Laundry Room Plumbing | 3 |
| /plumbing-maintenance-westchester-ny | Plumbing Maintenance | 3 |
| /backflow-testing-westchester-ny | Backflow Testing | 3 |

**Total: 1 homepage + 3 standard + 5 categories + 47 services = 56 pages.**

## Canonical category/service names

| Slug | Canonical Name |
|---|---|
| drainage-service-westchester-ny | Drainage Service |
| septic-system-service-westchester-ny | Septic System Service |
| gasfitter-westchester-ny | Gasfitter |
| bathroom-remodeler-westchester-ny | Bathroom Remodeler |
| water-damage-restoration-westchester-ny | Water Damage Restoration Service |
| drain-cleaning-westchester-ny | Drain Cleaning |
| hydro-jetting-westchester-ny | Hydro Jetting |
| sewer-line-repair-westchester-ny | Sewer Line Repair |
| sewer-camera-inspection-westchester-ny | Sewer Camera Inspection |
| grease-trap-cleaning-westchester-ny | Grease Trap Cleaning |
| septic-tank-service-westchester-ny | Septic Tank Service |
| gas-line-repair-westchester-ny | Gas Line Repair |
| gas-water-heater-installation-westchester-ny | Gas Water Heater Installation |
| boiler-installation-westchester-ny | Boiler Installation |
| bathroom-plumbing-remodeling-westchester-ny | Bathroom Plumbing Remodeling |
| toilet-installation-westchester-ny | Toilet Installation |
| shower-installation-westchester-ny | Shower Installation |
| bathtub-installation-westchester-ny | Bathtub Installation |
| shower-valve-replacement-westchester-ny | Shower Valve Replacement |
| urinal-installation-westchester-ny | Urinal Installation |
| leak-detection-westchester-ny | Leak Detection |
| slab-leak-repair-westchester-ny | Slab Leak Repair |
| burst-pipe-repair-westchester-ny | Burst Pipe Repair |
| frozen-pipe-repair-westchester-ny | Frozen Pipe Repair |
| sump-pump-installation-westchester-ny | Sump Pump Installation |
| water-leak-sensor-installation-westchester-ny | Water Leak Sensor Installation |
| emergency-plumbing-repair-westchester-ny | Emergency Plumbing Repair |
| water-heater-installation-westchester-ny | Water Heater Installation |
| tankless-water-heater-installation-westchester-ny | Tankless Water Heater Installation |
| hot-water-system-repair-westchester-ny | Hot Water System Repair |
| toilet-repair-westchester-ny | Toilet Repair |
| pipe-repair-westchester-ny | Pipe Repair |
| pipe-replacement-westchester-ny | Pipe Replacement |
| repiping-westchester-ny | Repiping |
| water-line-replacement-westchester-ny | Water Line Replacement |
| water-main-repair-westchester-ny | Water Main Repair |
| faucet-installation-westchester-ny | Faucet Installation |
| garbage-disposal-repair-westchester-ny | Garbage Disposal Repair |
| fixture-replacement-westchester-ny | Fixture Replacement |
| outdoor-faucet-repair-westchester-ny | Outdoor Faucet Repair |
| water-softener-installation-westchester-ny | Water Softener Installation |
| water-filtration-system-installation-westchester-ny | Water Filtration System Installation |
| low-water-pressure-repair-westchester-ny | Low Water Pressure Repair |
| sink-installation-westchester-ny | Sink Installation |
| kitchen-plumbing-remodeling-westchester-ny | Kitchen Plumbing Remodeling |
| commercial-plumbing-services-westchester-ny | Commercial Plumbing Services |
| plumbing-inspection-westchester-ny | Plumbing Inspection |
| appliance-hook-up-westchester-ny | Appliance Hook-Up |
| rainwater-tank-installation-westchester-ny | Rainwater Tank Installation |
| laundry-room-plumbing-westchester-ny | Laundry Room Plumbing |
| plumbing-maintenance-westchester-ny | Plumbing Maintenance |
| backflow-testing-westchester-ny | Backflow Testing |

## Category nesting table

| Service Slug | Parent Category Slug |
|---|---|
| drain-cleaning-westchester-ny | drainage-service-westchester-ny |
| hydro-jetting-westchester-ny | drainage-service-westchester-ny |
| sewer-line-repair-westchester-ny | drainage-service-westchester-ny |
| sewer-camera-inspection-westchester-ny | drainage-service-westchester-ny |
| grease-trap-cleaning-westchester-ny | drainage-service-westchester-ny |
| septic-tank-service-westchester-ny | septic-system-service-westchester-ny |
| gas-line-repair-westchester-ny | gasfitter-westchester-ny |
| gas-water-heater-installation-westchester-ny | gasfitter-westchester-ny |
| boiler-installation-westchester-ny | gasfitter-westchester-ny |
| bathroom-plumbing-remodeling-westchester-ny | bathroom-remodeler-westchester-ny |
| toilet-installation-westchester-ny | bathroom-remodeler-westchester-ny |
| shower-installation-westchester-ny | bathroom-remodeler-westchester-ny |
| bathtub-installation-westchester-ny | bathroom-remodeler-westchester-ny |
| shower-valve-replacement-westchester-ny | bathroom-remodeler-westchester-ny |
| urinal-installation-westchester-ny | bathroom-remodeler-westchester-ny |
| leak-detection-westchester-ny | water-damage-restoration-westchester-ny |
| slab-leak-repair-westchester-ny | water-damage-restoration-westchester-ny |
| burst-pipe-repair-westchester-ny | water-damage-restoration-westchester-ny |
| frozen-pipe-repair-westchester-ny | water-damage-restoration-westchester-ny |
| sump-pump-installation-westchester-ny | water-damage-restoration-westchester-ny |
| water-leak-sensor-installation-westchester-ny | water-damage-restoration-westchester-ny |
| emergency-plumbing-repair-westchester-ny | plumber |
| water-heater-installation-westchester-ny | plumber |
| tankless-water-heater-installation-westchester-ny | plumber |
| hot-water-system-repair-westchester-ny | plumber |
| toilet-repair-westchester-ny | plumber |
| pipe-repair-westchester-ny | plumber |
| pipe-replacement-westchester-ny | plumber |
| repiping-westchester-ny | plumber |
| water-line-replacement-westchester-ny | plumber |
| water-main-repair-westchester-ny | plumber |
| faucet-installation-westchester-ny | plumber |
| garbage-disposal-repair-westchester-ny | plumber |
| fixture-replacement-westchester-ny | plumber |
| outdoor-faucet-repair-westchester-ny | plumber |
| water-softener-installation-westchester-ny | plumber |
| water-filtration-system-installation-westchester-ny | plumber |
| low-water-pressure-repair-westchester-ny | plumber |
| sink-installation-westchester-ny | plumber |
| kitchen-plumbing-remodeling-westchester-ny | plumber |
| commercial-plumbing-services-westchester-ny | plumber |
| plumbing-inspection-westchester-ny | plumber |
| appliance-hook-up-westchester-ny | plumber |
| rainwater-tank-installation-westchester-ny | plumber |
| laundry-room-plumbing-westchester-ny | plumber |
| plumbing-maintenance-westchester-ny | plumber |
| backflow-testing-westchester-ny | plumber |

## Footer plan
Main nav + priority pages (Drainage Service, Water Heater Installation, Emergency
Plumbing Repair, Drain Cleaning) + all 5 secondary category pages + NAP (Armonk) +
service areas (Armonk, Pleasantville, Mount Kisco, Yonkers, Bedford, Scarsdale).
Footer links use plain functional labels (not anchor-strategy text).
