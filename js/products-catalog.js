/**
 * Al Rayyan - Exact Client Product Catalogue, Search, Category Tabs & Technical Specs
 * Synced verbatim from Revised - PRODUCT_PAGE.html (6 Disciplines / 40 Product Lines)
 */
(function () {
  "use strict";

  var CATALOG_DATA = [
  {
    "id": "electrical-instrumentation",
    "num": "01",
    "title": "Electrical & Instrumentation Bulk",
    "blurb": "Earthing, cables, trays, tubing, fittings, manifolds and electrical bulk materials.",
    "strip": "assets/images/products/strip1.jpg",
    "items": [
      {
        "id": "prod-earthing-lightning-protection",
        "img": "assets/images/products/e1.jpg",
        "name": "Earthing & lightning protection",
        "desc": "Copper rods, tapes, clamps and earth bars that carry fault current and lightning strikes safely to ground.",
        "tags": [
          "Copper",
          "Earth bars",
          "Clamps"
        ],
        "specs": [
          [
            "Standards",
            "IEC 62305, BS EN 62561, UL 467"
          ],
          [
            "Earth rods",
            "Copper-bonded steel, 14.2 / 17.2 mm dia, 1200-3000 mm, couplable"
          ],
          [
            "Conductors",
            "Bare copper tape 25x3 mm; stranded copper 25-120 mm²"
          ],
          [
            "Earth bars",
            "Copper bar with insulators, 4-12 way, disconnecting link"
          ],
          [
            "Clamps & accessories",
            "Copper alloy / bronze rod clamps, tape clips, test links"
          ],
          [
            "Bonding methods",
            "Exothermic welding or mechanical connection"
          ],
          [
            "Air termination",
            "Copper / aluminium rods, mesh conductors, holders"
          ],
          [
            "Inspection pits",
            "Concrete or polymer earth pits with covers"
          ],
          [
            "Certification",
            "EN 10204 2.1 / 3.1 on request"
          ]
        ]
      },
      {
        "id": "prod-power-control-instrument-fibre-optic-cables",
        "img": "assets/images/products/e2.jpg",
        "name": "Power, control, instrument & fibre optic cables",
        "desc": "Armoured and unarmoured cables for power distribution, control circuits, instrument signals and data.",
        "tags": [
          "Armoured",
          "LSZH",
          "Fibre"
        ],
        "specs": [
          [
            "Standards",
            "IEC 60502-1 / -2, BS 5308 Part 1 & 2, IEC 60332 (flame), IEC 60754 (halogen & acid gas), IEC 61034 (smoke density)"
          ],
          [
            "Voltage grades",
            "300/500 V, 600/1000 V, 3.6/6 kV up to 12/20 kV"
          ],
          [
            "Conductor",
            "Stranded copper, Class 2 to BS EN 60228 (aluminium on request)"
          ],
          [
            "Insulation",
            "XLPE, PVC or EPR"
          ],
          [
            "Screening",
            "Individual and / or overall Al-PET tape with tinned drain wire"
          ],
          [
            "Armour",
            "SWA, AWA or braid; unarmoured on request"
          ],
          [
            "Outer sheath",
            "PVC or LSZH, flame retardant, UV and hydrocarbon resistant"
          ],
          [
            "Sizes",
            "1.5-630 mm² power; 0.5-2.5 mm² instrument; 1-61 cores / pairs"
          ],
          [
            "Temperature rating",
            "90 °C XLPE, 70 °C PVC continuous"
          ],
          [
            "Fibre optic",
            "Single-mode & multi-mode, loose tube, armoured, indoor / outdoor"
          ]
        ]
      },
      {
        "id": "prod-cable-trays-ladders-support-systems",
        "img": "assets/images/products/x_ladder.jpg",
        "name": "Cable trays, ladders & support systems",
        "desc": "Galvanised and stainless tray and ladder systems that route and support cable runs across the plant.",
        "tags": [
          "Galvanised",
          "Stainless"
        ],
        "specs": [
          [
            "Standards",
            "NEMA VE 1, IEC 61537"
          ],
          [
            "Types",
            "Ladder, perforated, solid bottom, wire mesh"
          ],
          [
            "Widths",
            "50-1000 mm; side heights 50-150 mm"
          ],
          [
            "Material",
            "Hot-dip galvanised steel, pre-galvanised, SS316, GRP, aluminium"
          ],
          [
            "Thickness",
            "1.2-2.5 mm to load class"
          ],
          [
            "Standard length",
            "2.4 m, 3 m or 6 m"
          ],
          [
            "Galvanising",
            "Hot dip to EN ISO 1461 - minimum mean coating 45-55 microns on 1.5-3 mm material, heavier on thicker sections; pre-galvanised to EN 10346"
          ],
          [
            "Accessories",
            "Bends, tees, risers, reducers, covers, cantilever arms, supports"
          ],
          [
            "Load classification",
            "Per IEC 61537 with support span stated"
          ]
        ]
      },
      {
        "id": "prod-cable-glands-lugs-connectors-accessories",
        "img": "assets/images/products/x_glands.jpg",
        "name": "Cable glands, lugs, connectors & accessories",
        "desc": "Glands seal cable entries into equipment, including hazardous-area types; lugs and connectors make the terminations.",
        "tags": [
          "Ex-rated options",
          "Terminations"
        ],
        "specs": [
          [
            "Standards",
            "IEC 62444, BS 6121, IEC 60079-0 / -1 / -7"
          ],
          [
            "Hazardous area",
            "ATEX and IECEx certified Ex d / Ex e types available"
          ],
          [
            "Gland types",
            "Single and double compression, barrier, unarmoured"
          ],
          [
            "Sizes",
            "20-90 mm entry; M, PG, NPT and BSP threads"
          ],
          [
            "Materials",
            "Nickel-plated brass, SS316, aluminium"
          ],
          [
            "Ingress protection",
            "IP66 / IP68, deluge tested to DTS 01"
          ],
          [
            "Lugs & ferrules",
            "Copper tube terminals to DIN 46235, bimetallic types"
          ],
          [
            "Accessories",
            "Shrouds, earth tags, locknuts, adaptors, reducers, stopping plugs"
          ],
          [
            "Certification",
            "Ex certificate and test report supplied"
          ]
        ]
      },
      {
        "id": "prod-instrument-tubes-tube-fittings",
        "img": "assets/images/products/x_tubes.jpg",
        "name": "Instrument tubes & tube fittings",
        "desc": "Seamless stainless tubing with compression fittings for impulse lines and instrument air.",
        "tags": [
          "SS316",
          "Compression"
        ],
        "specs": [
          [
            "Tube standards",
            "ASTM A269 / A213, TP316 and 316L"
          ],
          [
            "Tube sizes",
            "1/8\" to 1\" OD; 6-25 mm metric"
          ],
          [
            "Wall thickness",
            "0.7-2.4 mm"
          ],
          [
            "Condition",
            "Seamless, bright annealed, fully softened for bending"
          ],
          [
            "Fitting type",
            "Twin ferrule compression, gaugeable, re-makeable"
          ],
          [
            "Fitting connections",
            "NPT, BSPT, BSPP, SAE, tube-to-tube"
          ],
          [
            "Working pressure",
            "Up to 413 bar (6000 psi), size dependent"
          ],
          [
            "Temperature",
            "-50 °C to +200 °C typical service"
          ],
          [
            "Testing",
            "Hydrostatic and eddy current per material standard"
          ],
          [
            "Certification",
            "EN 10204 3.1 with heat traceability"
          ]
        ]
      },
      {
        "id": "prod-instrument-valves-manifolds",
        "img": "assets/images/products/e5.jpg",
        "name": "Instrument valves & manifolds",
        "desc": "Needle, ball and check valves plus 2-, 3- and 5-valve manifolds that isolate and equalise transmitters.",
        "tags": [
          "Needle",
          "Manifolds"
        ],
        "specs": [
          [
            "Design standard",
            "ASME B16.34, manufacturer standard for manifolds"
          ],
          [
            "Valve types",
            "Needle, gauge, ball, check, double block and bleed"
          ],
          [
            "Manifolds",
            "2-valve, 3-valve and 5-valve"
          ],
          [
            "Body material",
            "SS316 / 316L; Monel, duplex and Alloy 400 on request"
          ],
          [
            "Pressure rating",
            "6000 psi (413 bar) CWP"
          ],
          [
            "Connections",
            "1/2\" NPT female / male, flanged to ASME B16.5, direct mount to DIN 19213"
          ],
          [
            "Packing",
            "PTFE standard; graphite for high temperature"
          ],
          [
            "Temperature",
            "-29 °C to +232 °C with PTFE packing"
          ],
          [
            "Testing",
            "API 598 / BS EN 12266-1 seat and shell test"
          ],
          [
            "Options",
            "Pipe stand mounting kits, bleed plugs, NACE MR0175 compliance"
          ]
        ]
      },
      {
        "id": "prod-junction-boxes-local-control-stations-electrical",
        "img": "assets/images/products/c1.jpg",
        "name": "Junction boxes, local control stations & electrical bulk",
        "desc": "Enclosures that gather field wiring, and stations that let operators start and stop equipment locally.",
        "tags": [
          "Enclosures",
          "LCS"
        ],
        "specs": [
          [
            "Standards",
            "IEC 60529, IEC 60079 (Ex e / Ex d), ATEX and IECEx"
          ],
          [
            "Enclosure material",
            "GRP, SS316, marine-grade aluminium with epoxy coating"
          ],
          [
            "Ingress protection",
            "IP66 / IP67"
          ],
          [
            "Sizes",
            "From 100x100 mm up to 600x600 mm, custom sizes available"
          ],
          [
            "Terminals",
            "2.5-35 mm², screw or spring clamp, numbered to drawing"
          ],
          [
            "Entries",
            "Drilled and tapped to client schedule, gland plates fitted"
          ],
          [
            "Local control stations",
            "Start / stop, local-remote selector, ammeter, emergency stop"
          ],
          [
            "Temperature",
            "-40 °C to +70 °C ambient"
          ],
          [
            "Documentation",
            "Ex certificate, GA drawing, wiring schedule, routine test report"
          ]
        ]
      }
    ]
  },
  {
    "id": "piping-bulk",
    "num": "02",
    "title": "Piping Bulk Materials",
    "blurb": "Pipes, fittings, flanges, valves, gaskets and fasteners in major material grades.",
    "strip": "assets/images/products/strip2.jpg",
    "items": [
      {
        "id": "prod-seamless-welded-pipes",
        "img": "assets/images/products/p1.jpg",
        "name": "Seamless & welded pipes",
        "desc": "Carbon steel, stainless, alloy, duplex and super duplex pipe for process, utility and pipeline service.",
        "tags": [
          "Carbon steel",
          "Stainless",
          "Duplex",
          "Super duplex"
        ],
        "specs": [
          [
            "Standards",
            "ASTM A106 Gr B, API 5L Gr B / X42-X65, ASTM A312 TP304 / 316L, A790 duplex, A333 Gr 6"
          ],
          [
            "Sizes",
            "NPS 1/2\" to 48\" (DN 15-1200)"
          ],
          [
            "Wall thickness",
            "SCH 10 to XXS per ASME B36.10M (carbon & alloy); SCH 5S to 80S per ASME B36.19M (stainless)"
          ],
          [
            "Manufacture",
            "Seamless, ERW, LSAW / SAWH"
          ],
          [
            "Materials",
            "Carbon steel, stainless, alloy, duplex and super duplex"
          ],
          [
            "Ends",
            "Bevelled to ASME B16.25, plain or threaded"
          ],
          [
            "Lengths",
            "Single or double random, 6 m and 12 m"
          ],
          [
            "Testing",
            "Hydrostatic, UT / RT, PMI, impact testing on request"
          ],
          [
            "Coating",
            "Bare, varnished, 3LPE, FBE or galvanised"
          ],
          [
            "Certification",
            "EN 10204 3.1 / 3.2; NACE MR0175 for sour service"
          ]
        ]
      },
      {
        "id": "prod-butt-weld-forged-threaded-fittings",
        "img": "assets/images/products/p2.jpg",
        "name": "Butt-weld, forged & threaded fittings",
        "desc": "Elbows, tees, reducers, caps and couplings that change direction, branch and reduce line size.",
        "tags": [
          "Elbows",
          "Tees",
          "Reducers"
        ],
        "specs": [
          [
            "Standards",
            "ASME B16.9 butt-weld, ASME B16.11 forged, MSS SP-75 (WPHY), SP-83 unions, SP-95 swage nipples, SP-97 branch outlet fittings"
          ],
          [
            "Types",
            "45° / 90° / 180° elbows (LR & SR), tees, reducers, caps, stub ends, couplings"
          ],
          [
            "Sizes",
            "NPS 1/2\"-48\" butt-weld; 1/2\"-4\" forged"
          ],
          [
            "Forged ratings",
            "3000 lb, 6000 lb and 9000 lb"
          ],
          [
            "Materials",
            "A234 WPB / WP11 / WP22, A403 WP304 / 316L, A815 WP S31803 / S32750 (butt-weld duplex), A182 F51 / F53 (forged), A420 WPL6"
          ],
          [
            "Wall thickness",
            "Matched to connecting pipe schedule"
          ],
          [
            "Ends",
            "Butt-weld, socket-weld or threaded NPT"
          ],
          [
            "Testing",
            "PMI, hardness, impact and NDE as specified"
          ],
          [
            "Certification",
            "EN 10204 3.1; NACE MR0175 on request"
          ]
        ]
      },
      {
        "id": "prod-flanges",
        "img": "assets/images/products/p3.jpg",
        "name": "Flanges",
        "desc": "Weld neck, slip-on, blind, socket-weld and specialty flanges: the bolted rims that join pipe to pipe, valve or equipment.",
        "tags": [
          "Weld neck",
          "Slip-on",
          "Blind",
          "Socket-weld"
        ],
        "specs": [
          [
            "Standards",
            "ASME B16.5 (1/2\"-24\"), B16.47 Series A & B (26\"-60\"), B16.36 orifice, EN 1092-1"
          ],
          [
            "Types",
            "Weld neck, slip-on, blind, socket-weld, threaded, lap joint, long weld neck"
          ],
          [
            "Pressure classes",
            "Class 150 to 2500 up to NPS 24 (B16.5); Class 75 to 900 for NPS 26-60 (B16.47); PN 6 to PN 250 (EN 1092-1)"
          ],
          [
            "Materials",
            "A105N, A182 F304 / F316L, F11 / F22, F51 / F53, A350 LF2"
          ],
          [
            "Facings",
            "Raised face, flat face, ring type joint (RTJ)"
          ],
          [
            "Surface finish",
            "Serrated 125-250 AARH; RTJ groove to ASME B16.20"
          ],
          [
            "Bore",
            "Matched to pipe schedule for weld neck types"
          ],
          [
            "Testing",
            "UT, PMI, hardness; impact testing for low temperature grades"
          ],
          [
            "Certification",
            "EN 10204 3.1 / 3.2; NACE MR0175 on request"
          ]
        ]
      },
      {
        "id": "prod-manual-actuated-control-valves",
        "img": "assets/images/products/p4.jpg",
        "name": "Manual, actuated & control valves",
        "desc": "Gate and ball valves for isolation, globe for throttling, check valves against backflow, with manual, actuated or control operation.",
        "tags": [
          "Gate",
          "Globe",
          "Ball",
          "Check"
        ],
        "specs": [
          [
            "Standards",
            "API 6D, API 600, API 602, ASME B16.34, BS 1868 / 1873"
          ],
          [
            "Types",
            "Gate, globe, check, ball, butterfly, plug and control valves"
          ],
          [
            "Sizes",
            "NPS 1/2\" to 48\""
          ],
          [
            "Pressure classes",
            "150 to 2500"
          ],
          [
            "Body materials",
            "A216 WCB, A352 LCC, A351 CF8M, A995 4A / 5A"
          ],
          [
            "Trim",
            "13Cr, SS316, Stellite-faced, NACE trim on request"
          ],
          [
            "Ends",
            "Flanged RF / RTJ, butt-weld, socket-weld, threaded"
          ],
          [
            "Operation",
            "Handwheel, gear operator, electric, pneumatic or hydraulic actuator"
          ],
          [
            "Testing",
            "API 598 shell and seat; fire safe to API 607 / API 6FA"
          ],
          [
            "Emissions",
            "ISO 15848 fugitive emission certification available"
          ]
        ]
      },
      {
        "id": "prod-gaskets",
        "img": "assets/images/products/p5a.jpg",
        "name": "Gaskets",
        "desc": "Spiral wound, ring joint, CNAF and engineered gaskets that seal the gap between two flange faces.",
        "tags": [
          "Spiral wound",
          "RTJ",
          "CNAF"
        ],
        "specs": [
          [
            "Standards",
            "ASME B16.20 (spiral wound & RTJ), ASME B16.21 (non-metallic), API 6A"
          ],
          [
            "Types",
            "Spiral wound (CG / CGI), ring type joint, kammprofile, CNAF sheet, PTFE"
          ],
          [
            "Sizes",
            "NPS 1/2\"-60\", Class 150-2500"
          ],
          [
            "Windings",
            "SS316L / 321 with flexible graphite or PTFE filler"
          ],
          [
            "Rings",
            "Outer centring ring carbon steel zinc-plated; inner ring the same material as the winding (SS316L / 321)"
          ],
          [
            "RTJ profiles",
            "R oval and octagonal, RX, BX"
          ],
          [
            "RTJ materials",
            "Soft iron, SS316, SS347, Inconel 625"
          ],
          [
            "Temperature",
            "Up to 500 °C with graphite filler"
          ],
          [
            "Colour coding",
            "Per ASME B16.20 winding and filler colour code"
          ],
          [
            "Certification",
            "EN 10204 3.1"
          ]
        ]
      },
      {
        "id": "prod-stud-bolts-nuts-washers-fasteners",
        "img": "assets/images/products/p5b.jpg",
        "name": "Stud bolts, nuts, washers & fasteners",
        "desc": "High-strength bolting that clamps a flanged joint to the load the gasket needs to seal.",
        "tags": [
          "High-strength",
          "Coated options"
        ],
        "specs": [
          [
            "Standards",
            "ASTM A193 / A194 (ambient & elevated temperature), ASTM A320 (low temperature), ASME B18.2.1, bolt lengths per ASME B16.5"
          ],
          [
            "Stud grades",
            "A193 B7, B7M, B16, B8 / B8M Class 1 & 2; A320 L7 / L7M / L43 for low temperature"
          ],
          [
            "Nut grades",
            "A194 2H, 2HM, Gr 7 / 7M (low temperature), Gr 8 / 8M (stainless), Gr 4"
          ],
          [
            "Sizes",
            "1/2\"-2.1/2\" and M10-M64"
          ],
          [
            "Threads",
            "UNC / 8UN per ASME B1.1; ISO metric coarse"
          ],
          [
            "Lengths",
            "Per flange class and gasket type, stud plus two nuts"
          ],
          [
            "Coatings",
            "PTFE (blue / green), hot-dip galvanised, zinc plated, plain oiled"
          ],
          [
            "Washers",
            "ASTM F436 hardened, through-hardened SS on request"
          ],
          [
            "Hardness",
            "NACE MR0175 limits, B7M / 2HM max 22 HRC"
          ],
          [
            "Certification",
            "EN 10204 3.1 with hardness and impact reports"
          ]
        ]
      }
    ]
  },
  {
    "id": "piping-specialties",
    "num": "03",
    "title": "Piping Specialties",
    "blurb": "Bends, strainers, access fittings, corrosion monitoring and engineered piping items.",
    "strip": "assets/images/products/strip3.jpg",
    "items": [
      {
        "id": "prod-hot-induction-bends",
        "img": "assets/images/products/sp1.jpg",
        "name": "Hot induction bends",
        "desc": "Pipe bent under local induction heat to a set radius, cutting weld joints on pipelines and headers.",
        "tags": [
          "Pipelines",
          "Custom radius"
        ],
        "specs": [
          [
            "Standards",
            "ASME B16.49, MSS SP-75, DNV-ST-F101 (formerly DNV-OS-F101) where applicable"
          ],
          [
            "Bend radius",
            "3D to 10D, 5D most common"
          ],
          [
            "Bend angles",
            "5° to 90°, custom angles on request"
          ],
          [
            "Sizes",
            "NPS 4\" to 56\""
          ],
          [
            "Materials",
            "ASTM A106, API 5L Gr B / X52-X70, A333 Gr 6, duplex"
          ],
          [
            "Wall thickness",
            "Mother pipe selected with extrados thinning allowance"
          ],
          [
            "Tangent lengths",
            "300-1000 mm, project specific"
          ],
          [
            "Heat treatment",
            "Normalised or quenched and tempered after bending"
          ],
          [
            "Testing",
            "UT, MPI, hardness survey, mechanical and impact tests"
          ],
          [
            "Coating",
            "Bare, 3LPE, FBE or as per line specification"
          ]
        ]
      },
      {
        "id": "prod-y-t-basket-temporary-strainers",
        "img": "assets/images/products/sp2.jpg",
        "name": "Y, T, basket & temporary strainers",
        "desc": "Screens that catch debris before it reaches pumps, meters and control valves.",
        "tags": [
          "Y-type",
          "Basket",
          "Temporary"
        ],
        "specs": [
          [
            "Standards",
            "ASME B16.34 body design, ASME B16.5 end connections"
          ],
          [
            "Types",
            "Y-type, T-type basket, conical and plate temporary strainers"
          ],
          [
            "Sizes",
            "NPS 1/2\"-24\" (Y-type); up to 48\" basket"
          ],
          [
            "Pressure classes",
            "150 to 1500"
          ],
          [
            "Body materials",
            "A216 WCB, A351 CF8M, duplex, LCC for low temperature"
          ],
          [
            "Screen",
            "SS304 / 316 perforated 1-5 mm or mesh 20-200"
          ],
          [
            "Open area",
            "Minimum 3 times the pipe bore as standard"
          ],
          [
            "Ends",
            "Flanged RF, butt-weld, socket-weld or threaded"
          ],
          [
            "Drain",
            "Plugged, valved or blow-off connection"
          ],
          [
            "Testing",
            "API 598 shell and seat test"
          ]
        ]
      },
      {
        "id": "prod-access-fittings-corrosion-monitoring-assemblies",
        "img": "assets/images/products/x_access.jpg",
        "name": "Access fittings & corrosion monitoring assemblies",
        "desc": "Let probes and coupons go into live lines under pressure to track corrosion without a shutdown.",
        "tags": [
          "High pressure",
          "Online"
        ],
        "specs": [
          [
            "System type",
            "2\" solid and hollow plug access fitting systems"
          ],
          [
            "Pipework design",
            "ASME B31.3 / B31.4 / B31.8"
          ],
          [
            "Working pressure",
            "Up to 414 bar (6000 psi)"
          ],
          [
            "Body materials",
            "A105, A182 F316, F51 duplex, Inconel cladding on request"
          ],
          [
            "Mounting",
            "Weldolet, flanged or hot tap installation"
          ],
          [
            "Devices carried",
            "Coupon holders, ER and LPR probes, injection quills, sampling devices"
          ],
          [
            "Retrieval",
            "Hydraulic retriever with service valve, under full line pressure"
          ],
          [
            "Safety",
            "Primary and secondary pressure barriers, retaining cap"
          ],
          [
            "Temperature",
            "-29 °C to +150 °C typical"
          ],
          [
            "Compliance",
            "NACE MR0175 for sour service"
          ]
        ]
      },
      {
        "id": "prod-corrosion-coupons-coupon-holders",
        "img": "assets/images/products/x_coupon.jpg",
        "name": "Corrosion coupons & coupon holders",
        "desc": "Metal samples exposed inside the line and weighed later to measure the corrosion rate.",
        "tags": [
          "Monitoring"
        ],
        "specs": [
          [
            "Standards",
            "ASTM G1, ASTM G4, NACE SP0775"
          ],
          [
            "Coupon types",
            "Flat strip, disc, ladder, multi-disc, scale coupons"
          ],
          [
            "Materials",
            "Matched to line: CS 1018, SS316, duplex, cupronickel"
          ],
          [
            "Preparation",
            "Abraded, degreased, pre-weighed to 0.1 mg and individually bagged"
          ],
          [
            "Holders",
            "PTFE-insulated, SS316 support rod, 1-4 coupon capacity"
          ],
          [
            "Mounting",
            "2\" access fitting system or flanged spool"
          ],
          [
            "Exposure period",
            "30-90 days typical"
          ],
          [
            "Reporting",
            "Weight loss converted to corrosion rate in mpy / mm per year"
          ],
          [
            "Supply",
            "Kits with certificates of weight, material and dimensions"
          ]
        ]
      },
      {
        "id": "prod-chemical-injection-quills-assemblies",
        "img": "assets/images/products/sp4.jpg",
        "name": "Chemical injection quills & assemblies",
        "desc": "Deliver inhibitors and treatment chemicals into the centre of the flow for even mixing.",
        "tags": [
          "Inhibitors",
          "Retractable"
        ],
        "specs": [
          [
            "Design code",
            "ASME B31.3; mounting to ASME B16.5"
          ],
          [
            "Types",
            "Retractable and non-retractable"
          ],
          [
            "Materials",
            "SS316L, duplex, Hastelloy C276, Alloy 625"
          ],
          [
            "Pressure rating",
            "Up to Class 1500 or 6000 psi via access fitting"
          ],
          [
            "Connections",
            "1\"-2\" flanged, NPT or access fitting mounted"
          ],
          [
            "Quill tip",
            "Open end, spray nozzle or integral check valve"
          ],
          [
            "Insertion depth",
            "Tip set to approximately one third of pipe inside diameter"
          ],
          [
            "Chemicals",
            "Corrosion inhibitor, biocide, methanol, scale inhibitor, demulsifier"
          ],
          [
            "Accessories",
            "Retraction tool, safety chain, isolation and bleed valves"
          ]
        ]
      },
      {
        "id": "prod-bird-screens-sample-coolers-trap-drains",
        "img": "assets/images/products/x_cooler.jpg",
        "name": "Bird screens, sample coolers & trap drains",
        "desc": "Vent protection, safe cooling of hot process samples, and condensate drainage.",
        "tags": [
          "Sampling",
          "Drains"
        ],
        "specs": [
          [
            "Bird screens",
            "SS316 mesh, 6-12 mm aperture, flanged to ASME B16.5, for vents and flare tips"
          ],
          [
            "Cooler design",
            "ASME VIII Div 1 coil-in-shell, SS316 coil"
          ],
          [
            "Cooler process side",
            "Up to 420 bar and 400 °C"
          ],
          [
            "Cooler cooling side",
            "Water at up to 10 bar, inlet / outlet flanged or threaded"
          ],
          [
            "Sample connection",
            "1/2\" NPT or tube fitting with isolation and needle valve"
          ],
          [
            "Trap drains",
            "Float, thermodynamic and thermostatic steam traps, condensate drains"
          ],
          [
            "Sizes",
            "1/2\"-2\""
          ],
          [
            "Connections",
            "Flanged, socket-weld or threaded"
          ],
          [
            "Accessories",
            "Drip pans, sample bottles, strainers, cooling water controls"
          ]
        ]
      },
      {
        "id": "prod-industrial-hoses-couplings-custom-components",
        "img": "assets/images/products/sp5.jpg",
        "name": "Industrial hoses, couplings & custom components",
        "desc": "Flexible hose assemblies and made-to-drawing piping components for non-standard needs.",
        "tags": [
          "Hoses",
          "Made to drawing"
        ],
        "specs": [
          [
            "Standards",
            "EN 853 / 856 hydraulic, EN 1765 & API 7K / 16C oilfield, EN 12115 chemical"
          ],
          [
            "Hose types",
            "Composite, rubber, PTFE-lined, metallic SS flexible, steam"
          ],
          [
            "Sizes",
            "1/2\" to 12\" bore"
          ],
          [
            "Working pressure",
            "Up to 345 bar (5000 psi) depending on type"
          ],
          [
            "Temperature",
            "-40 °C to +200 °C by construction"
          ],
          [
            "End fittings",
            "Camlock, hammer union, flanged ASME B16.5, TTMA, dry-break"
          ],
          [
            "Testing",
            "Hydrostatic proof test and electrical continuity, tagged and certified"
          ],
          [
            "Options",
            "Fire sleeve, anti-static wire, safety whip checks, lifting collars"
          ],
          [
            "Custom items",
            "Fabricated spools and special components made to drawing"
          ]
        ]
      }
    ]
  },
  {
    "id": "equipment-packages",
    "num": "04",
    "title": "Equipment & Engineered Packages",
    "blurb": "Utility, process, HVAC and communication equipment packages.",
    "strip": "assets/images/products/strip4.jpg",
    "items": [
      {
        "id": "prod-instrument-air-compressor-packages",
        "img": "assets/images/products/q1.jpg",
        "name": "Instrument air compressor packages",
        "desc": "Skid-built compressors that supply clean, dry air to pneumatic instruments and actuators.",
        "tags": [
          "Skid-mounted",
          "Utility"
        ],
        "specs": [
          [
            "Compressor type",
            "Oil-free or oil-injected rotary screw"
          ],
          [
            "Capacity",
            "50-2000 Nm³/h"
          ],
          [
            "Discharge pressure",
            "7-10 barg"
          ],
          [
            "Air quality",
            "ISO 8573-1 Class 1.2.1 achievable with dryer and filtration"
          ],
          [
            "Driver",
            "Electric TEFC motor, IE3 efficiency, Ex rated where required"
          ],
          [
            "Package scope",
            "Skid, air receiver, filters, aftercooler, interconnecting piping"
          ],
          [
            "Control",
            "PLC with duty / standby sequencing and remote signals"
          ],
          [
            "Noise",
            "Below 85 dBA at 1 m with acoustic enclosure"
          ],
          [
            "Area classification",
            "Safe area or hazardous area per project requirement"
          ],
          [
            "Documentation",
            "Datasheets, GA drawings, FAT and performance test reports"
          ]
        ]
      },
      {
        "id": "prod-air-dryer-nitrogen-generator-packages",
        "img": "assets/images/products/c4.jpg",
        "name": "Air dryer & nitrogen generator packages",
        "desc": "Remove moisture from compressed air and generate nitrogen on site for purging and blanketing.",
        "tags": [
          "Desiccant",
          "N₂ generation"
        ],
        "specs": [
          [
            "Dryer types",
            "Heatless and heated desiccant, refrigerated"
          ],
          [
            "Dew point",
            "-40 °C to -70 °C pressure dew point"
          ],
          [
            "Nitrogen technology",
            "PSA or membrane"
          ],
          [
            "Nitrogen purity",
            "95% to 99.999%"
          ],
          [
            "Nitrogen flow",
            "5-500 Nm³/h"
          ],
          [
            "Operating pressure",
            "7-10 barg"
          ],
          [
            "Vessel design",
            "ASME VIII Div 1 with U-stamp where specified"
          ],
          [
            "Instrumentation",
            "Dew point and purity analysers, PLC control, alarms"
          ],
          [
            "Package",
            "Skid mounted with buffer vessel, filters and valves"
          ],
          [
            "Utilities",
            "Instrument air supply and electrical power per datasheet"
          ]
        ]
      },
      {
        "id": "prod-pumps-pump-spares-chemical-injection-packages",
        "img": "assets/images/products/q2.jpg",
        "name": "Pumps, pump spares & chemical injection packages",
        "desc": "Process and utility pumps, spares, and dosing skids for accurate chemical injection.",
        "tags": [
          "Centrifugal",
          "Dosing"
        ],
        "specs": [
          [
            "Standards",
            "API 610 / ISO 5199 centrifugal; API 674 / 675 reciprocating and metering"
          ],
          [
            "Types",
            "Centrifugal, positive displacement, dosing, submersible"
          ],
          [
            "Capacity",
            "Up to 500 m³/h; metering pumps from 1 l/h"
          ],
          [
            "Head",
            "Up to 200 m"
          ],
          [
            "Materials",
            "Cast iron, carbon steel, SS316, duplex, Alloy 20"
          ],
          [
            "Mechanical seals",
            "API 682 seals with plan 11 / 21 / 52 / 53 flush arrangements"
          ],
          [
            "Baseplate",
            "API 610 baseplate with drip rim and coupling guard"
          ],
          [
            "Drivers",
            "Electric motors Ex e / Ex d, diesel or turbine drive"
          ],
          [
            "Testing",
            "Hydrostatic, performance and NPSH testing per API 610 / HI 14.6"
          ],
          [
            "Spares",
            "Commissioning, two-year operational and capital spares lists"
          ]
        ]
      },
      {
        "id": "prod-hvac-equipment-packaged-systems",
        "img": "assets/images/products/q3.jpg",
        "name": "HVAC equipment & packaged systems",
        "desc": "Packaged units and air handling for control rooms, substations and site buildings.",
        "tags": [
          "Packaged units",
          "AHU"
        ],
        "specs": [
          [
            "Types",
            "Packaged units, air handling units, fan coil units, splits, chillers"
          ],
          [
            "Capacity",
            "5-200 TR"
          ],
          [
            "Standards",
            "AHRI 340 / 360, ASHRAE, EN 1886 and EN 13053 for AHUs"
          ],
          [
            "Filtration",
            "ISO Coarse to ISO ePM1 per ISO 16890 (replaces G4-F9 of EN 779); H13 / H14 HEPA per EN 1822"
          ],
          [
            "Construction",
            "Galvanised or pre-painted steel; SS316 and marine finish for coastal sites"
          ],
          [
            "Refrigerant",
            "R410A / R134a; R32 or R1234ze where a lower-GWP refrigerant is specified"
          ],
          [
            "Ambient design",
            "Up to 50 °C"
          ],
          [
            "Applications",
            "Control rooms, substations, analyser houses, site offices"
          ],
          [
            "Pressurisation",
            "Positive pressurisation units for hazardous area buildings"
          ],
          [
            "Controls",
            "BMS ready, Modbus / BACnet communication"
          ]
        ]
      },
      {
        "id": "prod-heat-exchangers-pressure-vessels",
        "img": "assets/images/products/q4.jpg",
        "name": "Heat exchangers & pressure vessels",
        "desc": "Shell-and-tube exchangers and pressure vessels for heating, cooling and storage duties.",
        "tags": [
          "Shell & tube",
          "Vessels"
        ],
        "specs": [
          [
            "Types",
            "Shell and tube (TEMA R / C / B), plate, air cooled"
          ],
          [
            "Design code",
            "ASME VIII Div 1 / Div 2, PED, U-stamp available"
          ],
          [
            "Design pressure",
            "Up to 100 barg"
          ],
          [
            "Design temperature",
            "-45 °C to +400 °C"
          ],
          [
            "Materials",
            "Carbon steel, SS316L, duplex, titanium and cupronickel tubes"
          ],
          [
            "Tubes",
            "3/4\" and 1\" OD, BWG 12-16, expanded and / or seal welded"
          ],
          [
            "Corrosion allowance",
            "3 mm typical, project specific"
          ],
          [
            "NDE",
            "RT, UT, PT / MT per code and project ITP"
          ],
          [
            "Heat treatment",
            "PWHT where required by code"
          ],
          [
            "Documentation",
            "U1A form, MDR dossier, hydrotest and PWHT charts"
          ]
        ]
      },
      {
        "id": "prod-telecommunication-industrial-radio-systems",
        "img": "assets/images/products/q6.jpg",
        "name": "Telecommunication & industrial radio systems",
        "desc": "Site communication and radio networks for day-to-day operations and emergency response.",
        "tags": [
          "Radio",
          "Telecom"
        ],
        "specs": [
          [
            "Systems",
            "VHF / UHF radio, TETRA, PAGA, CCTV, telephony, intercom"
          ],
          [
            "Standards",
            "IEC 60945 marine, ATEX / IECEx for field equipment"
          ],
          [
            "Field devices",
            "Ex telephones, loudspeakers, beacons, call points"
          ],
          [
            "Ingress protection",
            "IP66 / IP67, salt-fog protected"
          ],
          [
            "Power",
            "24 VDC or 110-240 VAC with UPS backup"
          ],
          [
            "Antennas",
            "Base, mobile and directional with masts, feeders and lightning protection"
          ],
          [
            "Temperature",
            "-20 °C to +60 °C"
          ],
          [
            "Integration",
            "Interfaces to F&G, ESD and DCS systems"
          ],
          [
            "Services",
            "Survey, installation supervision, commissioning and training"
          ],
          [
            "Documentation",
            "Cause and effect charts, test and commissioning reports"
          ]
        ]
      },
      {
        "id": "prod-skid-mounted-process-packages",
        "img": "assets/images/products/q5.jpg",
        "name": "Skid-mounted & process packages",
        "desc": "Pre-assembled, tested process modules that shorten installation time on site.",
        "tags": [
          "Pre-tested",
          "Modular"
        ],
        "specs": [
          [
            "Typical scope",
            "Chemical injection, metering, filtration, utility and sampling skids"
          ],
          [
            "Piping design",
            "ASME B31.3"
          ],
          [
            "Vessel design",
            "ASME VIII Div 1"
          ],
          [
            "Structure",
            "Structural steel frame with drip tray, lifting lugs and access"
          ],
          [
            "Materials",
            "Carbon steel, SS316, duplex to process requirement"
          ],
          [
            "Instrumentation",
            "Local panel, PLC / RTU, Ex-rated field instruments"
          ],
          [
            "Coating",
            "NORSOK M-501 or client painting specification"
          ],
          [
            "Testing",
            "Hydrostatic, FAT, functional and loop checks"
          ],
          [
            "Delivery",
            "Fully assembled, tested and preserved for shipment"
          ],
          [
            "Documentation",
            "P&ID, GA, datasheets, ITP and final dossier"
          ]
        ]
      }
    ]
  },
  {
    "id": "structural-steel",
    "num": "05",
    "title": "Structural Steel",
    "blurb": "Tubulars, rebars, sections, plates, sheets and coils.",
    "strip": "assets/images/products/strip5.jpg",
    "items": [
      {
        "id": "prod-structural-tubulars-hollow-sections",
        "img": "assets/images/products/st1.jpg",
        "name": "Structural tubulars & hollow sections",
        "desc": "Round, square and rectangular sections for frames, supports and pipe racks.",
        "tags": [
          "RHS",
          "SHS",
          "CHS"
        ],
        "specs": [
          [
            "Standards",
            "EN 10219, EN 10210, ASTM A500 Gr B / C, ASTM A53"
          ],
          [
            "Shapes",
            "Circular (CHS), square (SHS), rectangular (RHS)"
          ],
          [
            "Sizes",
            "CHS 21.3-610 mm; SHS 20x20-400x400 mm; RHS to 500x300 mm"
          ],
          [
            "Thickness",
            "2-20 mm"
          ],
          [
            "Grades",
            "S235JRH, S275J0H, S355J2H to EN 10219 / EN 10210; ASTM A500 Gr B / C"
          ],
          [
            "Lengths",
            "6 m and 12 m, cut to length available"
          ],
          [
            "Tolerances",
            "EN 10219-2"
          ],
          [
            "Finish",
            "Black, shop primed or hot-dip galvanised to EN ISO 1461"
          ],
          [
            "Certification",
            "EN 10204 3.1 mill test certificate"
          ]
        ]
      },
      {
        "id": "prod-rebars-reinforcement-steel",
        "img": "assets/images/products/st2.jpg",
        "name": "Rebars & reinforcement steel",
        "desc": "Deformed bars for reinforced concrete foundations, plinths and civil works.",
        "tags": [
          "Deformed bar"
        ],
        "specs": [
          [
            "Standards",
            "BS 4449 Gr 500B, ASTM A615 Gr 60, GSO ISO 6935-2"
          ],
          [
            "Diameters",
            "8, 10, 12, 16, 20, 25, 32 and 40 mm"
          ],
          [
            "Yield strength",
            "500 MPa minimum (B500B)"
          ],
          [
            "Surface",
            "Deformed ribbed"
          ],
          [
            "Lengths",
            "12 m standard; cut and bent to BS 8666"
          ],
          [
            "Processing",
            "Cut, bend, mesh fabrication and couplers"
          ],
          [
            "Coating options",
            "Plain or epoxy coated to ASTM A775"
          ],
          [
            "Testing",
            "Tensile, bend / rebend and chemical analysis"
          ],
          [
            "Certification",
            "EN 10204 3.1 with mill test report"
          ]
        ]
      },
      {
        "id": "prod-angles-beams-channels",
        "img": "assets/images/products/st3.jpg",
        "name": "Angles, beams & channels",
        "desc": "Standard rolled sections for structures, platforms and supports.",
        "tags": [
          "Angles",
          "Beams",
          "Channels"
        ],
        "specs": [
          [
            "Standards",
            "EN 10025-2, ASTM A36 / A992, BS 4-1"
          ],
          [
            "Beam types",
            "UB, UC, IPE, HEA / HEB, W sections"
          ],
          [
            "Channels",
            "UPN, PFC and C sections"
          ],
          [
            "Angles",
            "Equal and unequal, 25x25 mm to 200x200 mm"
          ],
          [
            "Beam sizes",
            "100 mm to 900 mm depth"
          ],
          [
            "Grades",
            "S275JR, S355JR / J2, ASTM A36"
          ],
          [
            "Lengths",
            "6 m and 12 m"
          ],
          [
            "Tolerances",
            "EN 10034 (beams), EN 10056 (angles)"
          ],
          [
            "Finish",
            "Black, primed or hot-dip galvanised"
          ],
          [
            "Certification",
            "EN 10204 3.1"
          ]
        ]
      },
      {
        "id": "prod-plates-sheets-coils",
        "img": "assets/images/products/st4.jpg",
        "name": "Plates, sheets & coils",
        "desc": "Flat products for fabrication, cladding, base plates and tank work.",
        "tags": [
          "Plate",
          "Sheet",
          "Coil"
        ],
        "specs": [
          [
            "Standards",
            "ASTM A36, A516 Gr 70, A572, EN 10025; ASTM A240 for stainless"
          ],
          [
            "Plate thickness",
            "1.5-100 mm"
          ],
          [
            "Sheet thickness",
            "0.4-3 mm"
          ],
          [
            "Width",
            "Up to 3000 mm"
          ],
          [
            "Length",
            "Up to 12000 mm"
          ],
          [
            "Surface",
            "Hot rolled, cold rolled, chequered, pickled, 2B and No.4 finishes"
          ],
          [
            "Grades",
            "Carbon steel, SS304 / 316L, duplex, AR400 abrasion resistant"
          ],
          [
            "Testing",
            "UT to ASTM A435 / A578, impact testing on request"
          ],
          [
            "Processing",
            "Cut to size, profile and plasma cutting, rolling"
          ],
          [
            "Certification",
            "EN 10204 3.1 / 3.2"
          ]
        ]
      },
      {
        "id": "prod-carbon-stainless-alloy-options",
        "img": "assets/images/products/st5.jpg",
        "name": "Carbon, stainless & alloy options",
        "desc": "Material grades chosen to match the project specification and service environment.",
        "tags": [
          "Carbon steel",
          "Stainless",
          "Alloy"
        ],
        "specs": [
          [
            "Carbon steel",
            "S235, S275, S355, ASTM A36, A516 Gr 70"
          ],
          [
            "Stainless",
            "304 / 304L, 316 / 316L, 321, 347"
          ],
          [
            "Duplex",
            "UNS S31803 / S32205 and super duplex S32750"
          ],
          [
            "Low temperature",
            "A333 Gr 6, A350 LF2, A420 WPL6 with Charpy testing"
          ],
          [
            "Alloy steel",
            "A387 Gr 11 / 22, A335 P11 / P22 / P91"
          ],
          [
            "Galvanising",
            "Hot dip to EN ISO 1461, typically 610 g/m²"
          ],
          [
            "Selection basis",
            "Design temperature, pressure, corrosion and sour service"
          ],
          [
            "Testing",
            "Charpy impact at -20 / -46 °C, PMI, hardness"
          ],
          [
            "Compliance",
            "NACE MR0175 / ISO 15156 where required"
          ],
          [
            "Certification",
            "EN 10204 3.1 / 3.2"
          ]
        ]
      },
      {
        "id": "prod-project-cut-length-fabrication-support",
        "img": "assets/images/products/c5.jpg",
        "name": "Project cut-length & fabrication support",
        "desc": "Cut to project lengths and fabricated through approved partners, ready for site.",
        "tags": [
          "Cut to length",
          "Approved partners"
        ],
        "specs": [
          [
            "Cutting",
            "Sawing, plasma, oxy-fuel and laser profile cutting"
          ],
          [
            "Cut tolerance",
            "±2 mm typical on length"
          ],
          [
            "Forming",
            "Drilling, bending, rolling and punching"
          ],
          [
            "Welding",
            "Qualified WPS / PQR to ASME IX or AWS D1.1"
          ],
          [
            "NDE",
            "Visual, MPI, UT and RT per project ITP"
          ],
          [
            "Surface preparation",
            "Blast cleaning to SA 2.5"
          ],
          [
            "Painting",
            "Client specification or NORSOK M-501 systems"
          ],
          [
            "Galvanising",
            "Hot dip to EN ISO 1461"
          ],
          [
            "Traceability",
            "Heat number transfer and item marking"
          ],
          [
            "Documentation",
            "Fabrication drawings, ITP, NDE reports and final dossier"
          ]
        ]
      }
    ]
  },
  {
    "id": "ppe-mro",
    "num": "06",
    "title": "PPE, Industrial Consumables & MRO",
    "blurb": "Protective clothing, PPE, tools, machinery and industrial consumables.",
    "strip": "assets/images/products/strip6.jpg",
    "items": [
      {
        "id": "prod-fr-ifr-coveralls",
        "img": "assets/images/products/pp1.jpg",
        "name": "FR & IFR coveralls",
        "desc": "Flame-resistant workwear for hydrocarbon areas and hot work.",
        "tags": [
          "FR",
          "IFR"
        ],
        "specs": [
          [
            "Standards",
            "EN ISO 11612, EN 1149-5 anti-static, EN ISO 11611 welding, NFPA 2112"
          ],
          [
            "Fabric",
            "Inherent aramid blend or FR-treated cotton, 220-350 gsm"
          ],
          [
            "Arc rating",
            "ATPV / EBT determined to ASTM F1959; arc protection class to IEC 61482-2; garment selected against NFPA 70E"
          ],
          [
            "Sizes",
            "S to 5XL, regular and tall"
          ],
          [
            "Visibility",
            "Hi-vis reflective tape to EN ISO 20471"
          ],
          [
            "Features",
            "Concealed studs, radio and pen pockets, action back, leg zips"
          ],
          [
            "Colours",
            "Navy, orange, khaki and corporate colours"
          ],
          [
            "Laundering",
            "Minimum 50 industrial wash cycles with retained FR performance"
          ],
          [
            "Branding",
            "Embroidery, heat transfer and FR name tapes"
          ],
          [
            "Certification",
            "CE / UKCA marking with type examination certificate"
          ]
        ]
      },
      {
        "id": "prod-safety-helmets-footwear-gloves-eye-protection",
        "img": "assets/images/products/pp2.jpg",
        "name": "Safety helmets, footwear, gloves & eye protection",
        "desc": "Everyday site PPE for crews, visitors and contractors.",
        "tags": [
          "Head",
          "Hand",
          "Eye",
          "Foot"
        ],
        "specs": [
          [
            "Helmets",
            "EN 397 / ANSI Z89.1, 4 or 6 point harness, vented and non-vented"
          ],
          [
            "Helmet accessories",
            "Chin straps, visors, ear defender clips, lamp brackets"
          ],
          [
            "Footwear",
            "EN ISO 20345 S1P / S3, 200 J toe cap, penetration resistant midsole"
          ],
          [
            "Gloves",
            "EN 388 cut levels A-F, EN 407 heat, EN 374 chemical, impact types"
          ],
          [
            "Eye protection",
            "EN 166 / ANSI Z87.1, anti-fog and anti-scratch, goggles and face shields"
          ],
          [
            "Hearing protection",
            "EN 352 ear plugs and muffs, SNR 25-35 dB"
          ],
          [
            "Respiratory",
            "EN 149 FFP2 / FFP3 masks, half and full face with filters"
          ],
          [
            "Sizes",
            "Full size range including safety boots UK 5-14"
          ],
          [
            "Marking",
            "CE / UKCA with batch traceability"
          ],
          [
            "Guidance",
            "Inspection intervals and shelf life supplied with delivery"
          ]
        ]
      },
      {
        "id": "prod-industrial-hand-tools-power-tools",
        "img": "assets/images/products/pp3.jpg",
        "name": "Industrial hand tools & power tools",
        "desc": "Tools for installation, maintenance and shutdown work.",
        "tags": [
          "Hand tools",
          "Power tools"
        ],
        "specs": [
          [
            "Hand tools",
            "DIN / ANSI dimensioned spanners, sockets, pliers, hammers, pipe tools"
          ],
          [
            "Torque tools",
            "Click and digital wrenches to ISO 6789; hydraulic and pneumatic to 30,000 Nm"
          ],
          [
            "Calibration",
            "Certificates traceable to national standards"
          ],
          [
            "Power tools",
            "110 V, 220 V, 18-36 V cordless and pneumatic"
          ],
          [
            "Non-sparking",
            "Copper-beryllium and aluminium-bronze tools for hazardous areas"
          ],
          [
            "Insulated tools",
            "IEC 60900 rated to 1000 V"
          ],
          [
            "Tool sets",
            "Fitter, instrument technician, electrician and pipefitter kits"
          ],
          [
            "Storage",
            "Tool boxes, roller cabinets, foam inlays and shadow boards"
          ],
          [
            "Warranty",
            "Manufacturer warranty with local service support"
          ]
        ]
      },
      {
        "id": "prod-workshop-equipment-machinery",
        "img": "assets/images/products/pp4.jpg",
        "name": "Workshop equipment & machinery",
        "desc": "Equipment to set up and run maintenance workshops.",
        "tags": [
          "Workshop"
        ],
        "specs": [
          [
            "Benches & fixtures",
            "Workbenches, vices, pipe stands, welding tables"
          ],
          [
            "Machines",
            "Drill presses, band saws, bench grinders, hydraulic presses, lathes"
          ],
          [
            "Welding machines",
            "MMA / MIG / TIG 200-500 A, engine driven sets"
          ],
          [
            "Lifting equipment",
            "Chain blocks, lever hoists, beam trolleys, jacks"
          ],
          [
            "Slings & accessories",
            "EN 1492 webbing and EN 818 chain slings with test certificates"
          ],
          [
            "Material handling",
            "Pallet trucks, trolleys, drum handlers, storage racking"
          ],
          [
            "Power supply",
            "230 V single phase and 400 V three phase, 50 Hz (UAE supply)"
          ],
          [
            "Compliance",
            "CE marked, third party inspection and load testing available"
          ],
          [
            "Support",
            "Installation, commissioning and operator training on request"
          ]
        ]
      },
      {
        "id": "prod-welding-maintenance-consumables",
        "img": "assets/images/products/pp5.jpg",
        "name": "Welding & maintenance consumables",
        "desc": "Electrodes, lubricants, sprays, tapes and routine maintenance supplies.",
        "tags": [
          "Welding",
          "Lubricants"
        ],
        "specs": [
          [
            "Electrodes",
            "AWS A5.1 E6010 / E7018, A5.5 low alloy grades"
          ],
          [
            "Filler wires",
            "AWS A5.18 ER70S-2/6, A5.9 ER308L / 316L / 2209"
          ],
          [
            "Flux cored & SAW",
            "AWS A5.20 and A5.17 wires and fluxes"
          ],
          [
            "Packaging",
            "Vacuum sealed and hermetically sealed packs"
          ],
          [
            "Storage",
            "Baking ovens, holding ovens and portable quivers"
          ],
          [
            "Abrasives",
            "Cutting, grinding and flap discs to EN 12413"
          ],
          [
            "Lubricants",
            "NLGI 2 greases, EP gear oils, hydraulic and compressor oils"
          ],
          [
            "Sprays & chemicals",
            "Anti-spatter, zinc spray, penetrants, contact cleaners, degreasers"
          ],
          [
            "Sealants & tapes",
            "PTFE tape, anti-seize, thread sealants, self-amalgamating tape"
          ],
          [
            "Certification",
            "Batch certificates EN 10204 3.1 for welding consumables"
          ]
        ]
      },
      {
        "id": "prod-site-accessories-operational-consumables",
        "img": "assets/images/products/c6.jpg",
        "name": "Site accessories & operational consumables",
        "desc": "The day-to-day items that keep a site running.",
        "tags": [
          "Site supplies"
        ],
        "specs": [
          [
            "Barriers & signage",
            "Cones, barriers, chains, ISO 7010 safety signs, banners"
          ],
          [
            "Lock-out / tag-out",
            "Padlocks, hasps, valve and breaker lockouts, tags, station boards"
          ],
          [
            "Gas detection",
            "Portable single and multi-gas detectors with calibration kits"
          ],
          [
            "Lighting",
            "Portable, area and Ex-rated lighting with stands and cabling"
          ],
          [
            "Spill control",
            "Spill kits, drip trays, absorbent pads, drum bunds"
          ],
          [
            "First aid",
            "First aid kits, eyewash stations, stretchers, emergency showers"
          ],
          [
            "Temporary protection",
            "Tarpaulins, scaffold tags, netting, sand bags"
          ],
          [
            "General consumables",
            "Rags, cable ties, marking paint, tapes, gloves, bins"
          ],
          [
            "Supply options",
            "Bulk supply or pre-packed site kits with scheduled replenishment"
          ]
        ]
      },
      {
        "id": "prod-general-mro-for-oil-gas-and-industrial-facilitie",
        "img": "assets/images/products/x_mro.jpg",
        "name": "General MRO for oil & gas and industrial facilities",
        "desc": "One source for recurring maintenance, repair and operations requirements.",
        "tags": [
          "MRO"
        ],
        "specs": [
          [
            "Coverage",
            "Bearings, seals, gaskets, belts, chains, filters, fasteners, hoses, electricals"
          ],
          [
            "Sourcing",
            "OEM part numbers or qualified equivalents with cross-reference"
          ],
          [
            "Authorised supply",
            "Manufacturer-authorised channels where the client requires it"
          ],
          [
            "Spare parts kits",
            "Commissioning, two-year operational and shutdown kits"
          ],
          [
            "Obsolescence",
            "Alternatives proposed with technical comparison"
          ],
          [
            "Stocking",
            "Call-off orders, buffer stock and scheduled deliveries"
          ],
          [
            "Packing",
            "Preservation, marine packing and export crating"
          ],
          [
            "Logistics",
            "Consolidated shipments, customs clearance and site delivery"
          ],
          [
            "Documentation",
            "Material test certificates, packing lists, warranty documents"
          ]
        ]
      }
    ]
  }
];

  function esc(str) {
    return String(str || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("productCatalog");
    var tabsEl = document.getElementById("productFilterTabs");
    var listEl = document.getElementById("productCatalogList");
    var searchInput = document.getElementById("productSearchInput");
    var clearBtn = document.getElementById("productSearchClear");
    var countEl = document.getElementById("productResultCount");
    var noteEl = document.getElementById("productCatalogNote");
    var emptyEl = document.getElementById("productEmptyState");
    var resetBtn = document.getElementById("productResetBtn");

    if (!root || !tabsEl || !listEl) return;

    var activeCat = "all";
    var totalItems = 0;

    CATALOG_DATA.forEach(function (cat) {
      totalItems += cat.items.length;
      cat.items.forEach(function (item) {
        var specsHay = (item.specs || []).map(function (row) { return row[0] + " " + row[1]; }).join(" ");
        item._hay = (cat.title + " " + item.name + " " + item.desc + " " + item.tags.join(" ") + " " + specsHay).toLowerCase();
      });
    });

    function buildTabs() {
      var html = '<button type="button" class="catalog-tab is-active" data-cat="all" aria-pressed="true">' +
        'All <span class="catalog-tab-count">' + totalItems + '</span></button>';
      CATALOG_DATA.forEach(function (cat) {
        html += '<button type="button" class="catalog-tab" data-cat="' + esc(cat.id) + '" aria-pressed="false">' +
          esc(cat.title) +
          ' <span class="catalog-tab-count">' + cat.items.length + '</span></button>';
      });
      tabsEl.innerHTML = html;
    }

    function buildSpecsRows(specs) {
      return (specs || []).map(function (row) {
        return '<tr><th class="spec-label">' + esc(row[0]) + '</th><td class="spec-val">' + esc(row[1]) + '</td></tr>';
      }).join("");
    }

    function buildCatalog() {
      listEl.innerHTML = CATALOG_DATA.map(function (cat) {
        var cardsHtml = cat.items.map(function (item) {
          var tagsHtml = item.tags.map(function (tag) {
            return '<span class="card-tag">' + esc(tag) + '</span>';
          }).join("");

          return '<article class="main-product-card" data-cat-id="' + esc(cat.id) + '" data-hay="' + esc(item._hay) + '">' +
            '<div class="card-img-wrap">' +
              '<img src="' + esc(item.img) + '" alt="' + esc(item.name) + '" loading="lazy">' +
            '</div>' +
            '<h3 class="card-title">' + esc(item.name) + '</h3>' +
            '<p class="card-desc">' + esc(item.desc) + '</p>' +
            '<div class="card-tags">' + tagsHtml + '</div>' +
            '<button type="button" class="specs-toggle-bar" aria-expanded="false">' +
              '<span>Technical specifications</span>' +
              '<span class="toggle-icon">+</span>' +
            '</button>' +
            '<div class="specs-table-wrap collapsed">' +
              '<table class="specs-table"><tbody>' + buildSpecsRows(item.specs) + '</tbody></table>' +
            '</div>' +
            '<button type="button" class="btn-card-enquiry" data-enquiry-id="' + esc(item.id) + '" data-enquiry-name="' + esc(item.name) + '" data-enquiry-cat="' + esc(cat.title) + '">' +
              'Add to enquiry' +
            '</button>' +
          '</article>';
        }).join("");

        return '<div class="catalog-category-block" id="' + esc(cat.id) + '" data-cat-block="' + esc(cat.id) + '">' +
          '<div class="catalog-cat-header">' +
            '<span class="catalog-cat-num" aria-hidden="true">' + esc(cat.num) + '</span>' +
            '<div class="catalog-cat-meta">' +
              '<h2 class="main-heading catalog-cat-title">' + esc(cat.title) + '</h2>' +
              '<p class="catalog-cat-blurb">' + esc(cat.blurb) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="catalog-cat-strip"><img src="' + esc(cat.strip) + '" alt="' + esc(cat.title) + ' product range" loading="lazy"></div>' +
          '<div class="main-products-grid">' + cardsHtml + '</div>' +
        '</div>';
      }).join("");

      if (window.EnquiryCart && typeof window.EnquiryCart.updateUI === "function") {
        window.EnquiryCart.updateUI();
      }
    }

    function applyFilter() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      if (clearBtn) {
        clearBtn.hidden = query.length === 0;
      }

      var visibleCount = 0;
      var blocks = listEl.querySelectorAll(".catalog-category-block");

      blocks.forEach(function (block) {
        var catId = block.getAttribute("data-cat-block");
        var catMatches = activeCat === "all" || activeCat === catId;
        var blockVisible = 0;
        var stripEl = block.querySelector(".catalog-cat-strip");

        if (catMatches) {
          var cards = block.querySelectorAll(".main-product-card");
          cards.forEach(function (card) {
            var hay = card.getAttribute("data-hay") || "";
            var textMatches = !query || hay.indexOf(query) !== -1;
            card.hidden = !textMatches;
            if (textMatches) {
              blockVisible++;
              visibleCount++;
            }
          });
        }

        if (stripEl) {
          stripEl.hidden = !!query;
        }
        block.hidden = !catMatches || blockVisible === 0;
      });

      if (countEl) {
        countEl.textContent = "Showing " + visibleCount + " of " + totalItems + " product lines";
      }

      if (noteEl) {
        noteEl.hidden = visibleCount === 0;
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    function setActiveCategory(catId, scrollToBlock) {
      activeCat = catId || "all";
      var buttons = tabsEl.querySelectorAll(".catalog-tab");
      buttons.forEach(function (btn) {
        var isMatch = btn.getAttribute("data-cat") === activeCat;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });
      applyFilter();

      if (scrollToBlock && activeCat !== "all") {
        var toolbar = document.getElementById("productCatalogToolbar");
        var target = toolbar || document.getElementById(activeCat);
        if (target) {
          var top = target.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      }
    }

    buildTabs();
    buildCatalog();

    var initialHash = (window.location.hash || "").replace(/^#/, "");
    var validHashCat = CATALOG_DATA.some(function (c) { return c.id === initialHash; });
    setActiveCategory(validHashCat ? initialHash : "all", validHashCat);

    tabsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".catalog-tab");
      if (!btn) return;
      var catId = btn.getAttribute("data-cat");
      setActiveCategory(catId, false);
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        applyFilter();
        if (searchInput) searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        setActiveCategory("all", false);
      });
    }

    listEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".specs-toggle-bar");
      if (!btn) return;
      var tableWrap = btn.nextElementSibling;
      var icon = btn.querySelector(".toggle-icon");
      var textSpan = btn.querySelector("span:first-child");
      if (tableWrap && tableWrap.classList.contains("specs-table-wrap")) {
        var isCollapsed = tableWrap.classList.toggle("collapsed");
        btn.setAttribute("aria-expanded", String(!isCollapsed));
        if (icon) icon.textContent = isCollapsed ? "+" : "−";
        if (textSpan) textSpan.textContent = isCollapsed ? "Technical specifications" : "Hide specifications";
      }
    });
  });
})();
