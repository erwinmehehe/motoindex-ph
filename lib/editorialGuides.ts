import { seoGapGuides2026 } from "./seoGapGuides2026";
import { transportGuides2026 } from "./transportGuides2026";
import { transportGuidesWave2 } from "./transportGuidesWave2";
import { transportGuidesWave3 } from "./transportGuidesWave3";

export type EditorialGuide = {
  slug: string;
  kicker: string;
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  lastChecked: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
  faqs: { question: string; answer: string }[];
  related: { href: string; title: string; description: string }[];
  sources: { label: string; url: string }[];
};

export const editorialGuides: EditorialGuide[] = [
  {
    "slug": "motorstar-cafe-150",
    "kicker": "Philippine buying guide",
    "title": "MotorStar Café 150 Price Philippines",
    "seoTitle": "MotorStar Café 150 Price Philippines",
    "description": "MSS Cycle Trading lists the MotorStar Café 150 at ₱66,000. See what the price covers, from its 149.5 cc engine to its five-speed gearbox and 15-litre tank.",
    "intro": "MSS Cycle Trading lists the Café 150 at ₱66,000. Its Philippine listing describes a carbureted 149.5 cc engine, five-speed manual gearbox and 15 L fuel tank.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "What does ₱66,000 buy?",
        "body": [
          "MSS Cycle Trading’s listing describes a carbureted, air-cooled single with electric and kick starting. The gearbox has five speeds. If you’re coming from a twist-and-go scooter, spend part of the viewing checking the clutch reach and your left-foot position. Those are the controls you’ll use through every tricycle queue and uphill junction on your commute.",
          "Treat ₱66,000 as the distributor’s listed price. Ask the branch to itemise the motorcycle, registration and delivery separately. That gives you a usable cash baseline even if you eventually buy on instalment."
        ]
      },
      {
        "heading": "The detail that matters when you get a puncture",
        "body": [
          "Both 17-inch wheels are spoked, and MSS specifies tube-type tyres. The two ends take different sizes. When a shop quotes a replacement, ask whether it includes the matching inner tube, fitting and wheel balancing. A price for the tyre alone can understate the bill.",
          "On a second-hand Café 150, look at the markings on the tyres actually fitted. If a previous owner has changed the wheels, have a shop identify the rim and tyre combination before ordering the sizes in the catalogue."
        ]
      },
      {
        "heading": "How far will the 15-litre tank take you?",
        "body": [
          "The distributor publishes tank capacity but gives no measured Philippine fuel-consumption figure in its listing. A range estimate needs both. If a seller says the bike does 40 km/L, ask how they measured it and whether the riding was comparable to yours.",
          "For a useful ownership figure, record the distance and litres across several full-to-full refills. Dividing total kilometres by total litres accounts for heavier traffic days. Leave a reserve when using that result to plan stops."
        ]
      },
      {
        "heading": "Café 150 or Café 400?",
        "body": [
          "The names and retro styling make them easy to group together. For a first purchase, start with how each fits you and how much of your budget remains for ownership. Sit on both, move each out of a parking slot and price a pair of tyres for each model. Those three checks tell you more about living with the bike than a side-by-side photo."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What wheels does the Café 150 use?",
        "answer": "MSS lists spoked wheels with tube-type tires, 110/70-17 at the front and 130/70-17 at the rear. Match both size and construction when pricing replacements."
      }
    ],
    "related": [
      {
        "href": "/motorcycles/motorstar/cafe-400",
        "title": "MotorStar Café 400",
        "description": "Compare the details before requesting a quote."
      }
    ],
    "sources": [
      {
        "label": "MSS Cycle Trading Café 150",
        "url": "https://msscycletrading.com.ph/product/cafe-150/"
      }
    ]
  },
  {
    "slug": "motorstar-easyride-150",
    "kicker": "Philippine buying guide",
    "title": "MotorStar Easyride 150 Price Philippines",
    "seoTitle": "MotorStar Easyride 150 Price Philippines",
    "description": "MotorStar Easyride 150 prices range from ₱54,500 to ₱84,000 across four variants. Compare the CL, CL Fi, Fi and P Fi before choosing an instalment plan.",
    "intro": "MSS Cycle Trading lists the Easyride 150CL at ₱54,500, the 150 CL Fi at ₱66,000, the 150 Fi at ₱82,000 and the 150 P Fi at ₱84,000. Ask for the complete variant name on a cash quote.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "Start with the letters after ‘150’",
        "body": [
          "At the same Philippine distributor, the 150CL is listed at ₱54,500 and the 150 CL Fi at ₱66,000. The 150 Fi is ₱82,000, while the 150 P Fi is ₱84,000. The spread between the lowest and highest of these four is ₱29,500. That makes a listing headed simply ‘Easyride 150’ too vague for a price comparison.",
          "Ask for the exact model name on the sales invoice and a photo of the unit the branch will release. Keep the quoted colour and variant in the same message as the price. That makes it easier to spot a substitution if the branch offers a different unit before release."
        ]
      },
      {
        "heading": "How a low down payment changes the comparison",
        "body": [
          "Suppose a dealer offers the 150 CL Fi for ₱10,000 down and ₱2,800 a month for 36 months. Those example terms add up to ₱110,800 before separately charged fees. Against the ₱66,000 catalogue reference, the difference is ₱44,800. This is a worked example. The distributor does not advertise those financing terms in the listing.",
          "For a real offer, use the branch’s written cash price for that same unit. Ask whether registration, insurance or processing is already included in the down payment. Count each charge once. Compare the total first, then decide whether the monthly payment fits."
        ]
      },
      {
        "heading": "Buying a second-hand Easyride",
        "body": [
          "Take the complete variant name to the shop you expect to use for servicing. Ask for the price and lead time of a drive belt and routine service parts for that version. A quote for a different Easyride can make an older scooter look cheaper to own than it is.",
          "If the seller advertises an upgraded unit, ask which original parts come with it and keep the cost of returning it to standard separate from your purchase budget. Compare the used asking price with the same variant’s cash quote, including the work your mechanic identifies."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How should I compare installment offers?",
        "answer": "Use the written cash price for the exact variant. Add the down payment, every scheduled payment and any separately charged fees before comparing the total with a cash purchase."
      }
    ],
    "related": [
      {
        "href": "/tools/motorcycle-loan-calculator",
        "title": "Motorcycle loan calculator",
        "description": "Compare the details before requesting a quote."
      }
    ],
    "sources": [
      {
        "label": "MSS Cycle Trading MotorStar catalog",
        "url": "https://msscycletrading.com.ph/product-category/motorstar/"
      }
    ]
  },
  {
    "slug": "tvs-xl100",
    "kicker": "Philippine buying guide",
    "title": "TVS XL100 Price Philippines",
    "seoTitle": "TVS XL100 Price Philippines",
    "description": "The TVS XL100 launched at ₱31,990 for the Regular and ₱36,990 for the Premium. Compare the trims and see what to check in a current dealer quote.",
    "intro": "Wheeltek lists a 99.7 cc XL100 with a 4 L tank and 16-inch wheels. Its Philippine product page accepts inquiries and gives no cash price. Ask a branch for the exact version and a dated quote.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "What did the XL100 cost in the Philippines?",
        "body": [
          "At the December 2019 Philippine launch, the XL100 Regular was reported at ₱31,990 and the Premium at ₱36,990. That ₱5,000 difference helps explain why two old ads can show different prices for what looks like the same moped. Wheeltek’s Philippine product listing today gives specifications and an enquiry form, with no published cash amount.",
          "For a unit advertised as brand new, ask which trim the branch has on hand, the model year and when the warranty starts. A dated quote for a specific unit is a better buying reference than carrying the 2019 launch figure forward."
        ]
      },
      {
        "heading": "What ‘automatic’ means on an XL100",
        "body": [
          "The Philippine launch model used a single-speed gearbox, centrifugal clutch and chain final drive. You don’t change gears by hand, but the bike still has an external drive chain. That distinction matters if you’re budgeting maintenance by comparison with a belt-drive scooter.",
          "Wheeltek lists the same 2.50 × 16 tyre size at both ends. Its brake figures differ front to rear, however: 80 mm and 110 mm drums respectively. Give a parts counter the wheel position as well as the model when requesting brake shoes."
        ]
      },
      {
        "heading": "Will it work for a small delivery business?",
        "body": [
          "Weigh a typical load before you shop. Include the rider, box and mounting hardware. A 70 kg rider, an 8 kg box and 30 kg of goods already total 108 kg. The 2019 launch report cited a 130 kg payload. Confirm the rating on the exact bike and the separate limit on its rack before budgeting around that example.",
          "Take your usual container to the viewing. Check where it sits, whether it leaves the lights visible and whether you can still put the bike on its stand in the space you use at home. For bottled goods or dense stock, weight can become the limit long before the box looks full."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What should a delivery rider check?",
        "answer": "Ask for the load limit printed in the manual for the exact unit, then account for the rider, rack and cargo. The Philippine listing does not specify a payload figure."
      }
    ],
    "related": [
      {
        "href": "/guides/tvs-motorcycle-philippines",
        "title": "TVS motorcycles in the Philippines",
        "description": "Compare the details before requesting a quote."
      }
    ],
    "sources": [
      {
        "label": "Wheeltek XL100 Philippine listing",
        "url": "https://wheeltek.com.ph/vehicles/xl100/"
      },
      {
        "label": "Philippine launch coverage, December 2019",
        "url": "https://www.topgear.com.ph/moto-sapiens/motorcycle-news/tvs-dazz-prime-xl100-ph-launch-a2634-20191210"
      },
      {
        "label": "MotoPinas report on XL100 Regular and Premium",
        "url": "https://www.motopinas.com/motorcycle-news/tvs-motor-launches-xl100-and-dazz-prime-starting-at-php32k.html"
      }
    ]
  },
  {
    "slug": "tvs-dazz-110",
    "kicker": "Philippine buying guide",
    "title": "TVS Dazz 110 Price Philippines",
    "seoTitle": "TVS Dazz 110 Price Philippines",
    "description": "The TVS Dazz Prime launched at ₱59,990 in the Philippines. See which version that price covers and what to check before buying a second-hand Dazz 110.",
    "intro": "Wheeltek lists the Dazz with a 109.6 cc engine, electric and kick starting, and a 5.1 L tank. The dealer accepts price inquiries without publishing a Philippine cash figure.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "Dazz and Dazz Prime: which price applies?",
        "body": [
          "The Dazz Prime launched in the Philippines in December 2019 at ₱59,990. Coverage of that event identifies the Prime by features including a covered USB port and storage pockets. Wheeltek’s product page is headed simply ‘Dazz’ and offers a branch enquiry. It does not give a current cash price.",
          "If a second-hand advert says ‘Prime’, ask for the model year and photos of the actual scooter. Decals are easy to replace. Match the model details in the papers and inspect the features that matter to you before using the Prime launch price as a reference."
        ]
      },
      {
        "heading": "What to look at on a daily commuter",
        "body": [
          "Wheeltek lists a 109.6 cc engine, electric and kick starting, a 5.1-litre fuel tank and different tubeless tyres front and rear. The Philippine launch account describes the Dazz Prime as an automatic scooter. For a rider moving up from a bicycle or manual underbone, try the seating position with your usual shoes and bag before comparing accessories.",
          "Bring the helmet you use. Check whether it fits in the particular unit’s storage and whether the seat latches without pressure. Photos of an open compartment tell you very little about the fit of a full-face helmet with a spoiler."
        ]
      },
      {
        "heading": "How to put a fair number on a used Dazz",
        "body": [
          "Use a fresh branch quote as your comparison point where available. Then price the specific work the used scooter needs. Wheeltek lists an 80/90-14 front tyre and a 90/80-14 rear, so ask a tyre shop to quote the pair fitted. Ask your mechanic to separate any front disc work from rear drum work on the estimate.",
          "For example, a ₱5,000 price difference disappears if the lower-priced unit needs ₱5,000 of immediate work. Bring both figures to the negotiation. Service receipts for the actual unit help more than a seller’s assurance that everything is newly replaced."
        ]
      }
    ],
    "faqs": [
      {
        "question": "How can I compare a used Dazz with a dealer offer?",
        "answer": "Request a written cash price and stock confirmation from the branch. For a used example, record the model year and price any tires or brake work it needs before comparing the two totals."
      }
    ],
    "related": [
      {
        "href": "/guides/tvs-xl100",
        "title": "TVS XL100 Philippine guide",
        "description": "Compare the details before requesting a quote."
      }
    ],
    "sources": [
      {
        "label": "Wheeltek Dazz Philippine listing",
        "url": "https://wheeltek.com.ph/vehicles/dazz/"
      },
      {
        "label": "Philippine launch coverage, December 2019",
        "url": "https://www.topgear.com.ph/moto-sapiens/motorcycle-news/tvs-dazz-prime-xl100-ph-launch-a2634-20191210"
      }
    ]
  },
  {
    "slug": "rusi-classic-250i",
    "kicker": "Philippine buying guide",
    "intro": "₱80,000 is a published Philippine price reference for the Rusi Classic 250i. It comes from a third-party model listing. For a purchase this week, ask the Rusi branch handling the unit for a written cash quote with its model year, included charges and release price. This matters particularly when an advert shortens the name to “Classic 250” and leaves out the variant.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "What you get for the quoted price",
        "body": [
          "The listing describes a 250 cc manual motorcycle with a 12-litre tank, a 790 mm seat and 17-inch wheels. A seat-height figure is a starting point for fit. On a branch visit, wear your usual riding shoes, put both hands on the bars and see whether you can move the bike backwards out of a parking slot. The width of the seat and the slope of your parking space affect that manoeuvre.",
          "Ask the branch to identify the brakes fitted to the unit. The source used for the price does not confirm ABS. If ABS is part of your buying decision, request the specification for that model year and have the branch demonstrate how the system is identified on the motorcycle. A photo showing a disc brake alone cannot settle the question."
        ]
      },
      {
        "heading": "How much will it cost on instalment?",
        "body": [
          "A monthly payment only becomes useful once you know the term. For illustration, ₱15,000 down and ₱3,500 per month for 24 months comes to ₱99,000 before any extra fees. Against an ₱80,000 cash quote for the same unit, that would be a ₱19,000 difference. These are sample payment terms. Ask the selling branch for its own figures.",
          "Get registration, insurance and processing charges itemised. If the branch has already included a charge in the down payment, counting it again inflates your estimate. If two offers have different terms, write down the total amount payable for each. A longer term can produce the smaller monthly figure and the larger overall bill."
        ]
      },
      {
        "heading": "When a second-hand Classic 250i makes sense",
        "body": [
          "Start the comparison with the exact model year and the condition in which you could use the bike. Ask the owner to identify any changes to the tyres, wheels, suspension, exhaust or seat. If it has been customised, find out whether the original parts are included and ask a shop to price any work you would want reversed.",
          "A ₱10,000 saving on the asking price leaves little room if the unit immediately needs tyres, battery and workshop time. Use written estimates from your own mechanic and price the tyres in the sizes actually fitted. For someone buying the bike for a daily commute, include the time it would spend waiting for parts. That gives you a fair figure to put beside a branch quote for a ready-to-ride unit."
        ]
      }
    ],
    "faqs": [],
    "related": [],
    "sources": [
      {
        "label": "Classic 250i model reference",
        "url": "https://www.kamote.ph/motorcycle/rusi-classic-250i"
      }
    ],
    "title": "Rusi Classic 250i Price Philippines",
    "seoTitle": "Rusi Classic 250i Price Philippines",
    "description": "The Rusi Classic 250i has a published price reference of ₱80,000. See how to compare a dealer’s cash quote with the full cost of an instalment offer."
  },
  {
    "slug": "motorstar-z200",
    "kicker": "Philippine buying guide",
    "intro": "A Philippine listing for a “MotorStar Z200” can refer to the original Xplorer Z200 or use the name loosely for a later bike. InsideRACING dates the original model’s local introduction to 2004. A separate Philippine price reference lists an Xplorer Z200 S at ₱72,000 as of 13 November 2026. Keep that suffix and date attached to the figure. An early Z200 advertised second-hand needs its own valuation.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "Identify the bike before comparing prices",
        "body": [
          "Start with the model designation on the registration papers and the year recorded there. Ask the owner whether the tank, fairings or instruments have been replaced. A repaint or a newer set of panels can make a tidy bike look more recent than it is. If the seller calls it a Z200 S, ask what identifies it as that particular version.",
          "This matters at the parts counter as well. Denso’s Philippine application catalogue lists the Xplorer Z-200 and the Xplorer Z-250 separately, even though both entries include the same plug reference. Finding one shared service part is weak evidence that other parts will fit. For a replacement instrument cluster, body panel or cable, have the shop match the actual unit or original part number."
        ]
      },
      {
        "heading": "What is a used Z200 worth?",
        "body": [
          "A single asking price can’t establish a market range. Build a shortlist of the same generation in your area and record what comes with each bike: service receipts, stock parts, registration status and work due. Keep restored units separate from unfinished projects. An owner may have spent heavily on a repaint while the next buyer still has to replace tyres and repair the charging system.",
          "Suppose two bikes are offered at ₱38,000 and ₱45,000. If an independent inspection finds ₱9,000 in immediate work on the cheaper one, its starting cost becomes ₱47,000. Those numbers are an illustration, not observed selling prices. The useful comparison is between bikes you could ride in comparable condition."
        ]
      },
      {
        "heading": "Three details worth a second look at the viewing",
        "body": [
          "Ask to see the motorcycle started cold and restarted after it warms up. Bring a mechanic if you have little experience with older bikes. Have them inspect the steering and wheels, charging system and signs of earlier repairs under the bodywork. Ask which faults affect immediate use and which are cosmetic.",
          "Finally, price the part you would least like to wait for. A generic service item may be easy to buy while a damaged model-specific panel takes weeks to locate. If the Z200 will be your only ride to work, a realistic lead time belongs in the decision alongside the asking price."
        ]
      }
    ],
    "faqs": [],
    "related": [],
    "sources": [
      {
        "label": "InsideRACING’s model history",
        "url": "https://insideracing.com.ph/motorstar-zs150-a-notch-higher-in-beauty-built-and-performance-than-before/"
      },
      {
        "label": "Xplorer Z200 S price reference",
        "url": "https://kuhana.ph/motorcycles/motorstar/xplorer-z200-s"
      },
      {
        "label": "Denso Philippine application catalogue",
        "url": "https://www.denso.com/global/en/products-and-services/automotive-service-parts-and-accessories/plug/search/ebook/ph_m/pdf/3.pdf"
      }
    ],
    "title": "MotorStar Z200 Price Philippines",
    "seoTitle": "MotorStar Z200 Price Philippines",
    "description": "The Xplorer Z200 S has a ₱72,000 Philippine price reference. Learn how to identify the original Z200 and assess a second-hand bike’s asking price."
  },
  {
    "slug": "motorstar-viber",
    "kicker": "Philippine buying guide",
    "intro": "The MotorStar Viber Standard has a published Philippine price reference of ₱39,000. That figure comes from a local vehicle directory. Before using it to negotiate, get a cash quote for an available unit and find out what warranty comes with its battery. On a second-hand electric scooter, the battery can matter more to the price than the odometer.",
    "lastChecked": "2026-12-11",
    "sections": [
      {
        "heading": "What the battery figures actually tell you",
        "body": [
          "The published specifications give 48 volts and 12 amp-hours. Multiply those figures and you get 576 watt-hours, or 0.576 kWh of nominal battery capacity. That is useful when comparing two packs. It doesn’t tell you how far this particular scooter will go on your route. Battery condition, gradients, load and repeated starts all matter. Look at the label on the installed pack, particularly if the seller says it has been replaced.",
          "Take a rider who travels eight kilometres each way. That is 16 km between home charges, before a school pick-up or a detour. The buying question is whether the actual unit can comfortably cover that distance with some charge left. Arrange a demonstration over a known distance with the seller. Note the starting charge, distance and ending indication. A spin around the block tells you the scooter moves. It tells you very little about a full week’s commute."
        ]
      },
      {
        "heading": "How much electricity will it use?",
        "body": [
          "If your electricity rate were ₱12 per kWh, 0.576 kWh would be worth about ₱6.91. That is the arithmetic value of the pack’s nominal capacity at an illustrative rate. A charger draws extra energy from the wall, and most top-ups start above empty. For a figure you can budget with, measure several ordinary charges using a suitable plug-in energy meter. Multiply the measured kWh by the rate on your own bill.",
          "For a condo or rented room, settle the charging arrangement before buying. Where will the scooter or battery spend the night? Does the building permit charging there? Can you use the supplied charger according to its instructions? A low electricity bill means little if your available socket is nowhere near your parking slot."
        ]
      },
      {
        "heading": "What to ask before paying for a second-hand Viber",
        "body": [
          "Ask for the pack’s installation date, receipt and remaining warranty, plus a written replacement quote that includes labour. Have the seller show the supplied charger working. If the pack has been changed, get the exact part number and have compatibility confirmed by the servicing shop.",
          "Put those numbers beside the asking price. A hypothetical ₱25,000 scooter with a ₱10,000 replacement estimate is a ₱35,000 decision before other repairs. Compare that with a dated dealer quote and its warranty. Two Viber units with identical paint and mileage can make very different financial sense once the battery is priced in."
        ]
      }
    ],
    "faqs": [],
    "related": [],
    "sources": [
      {
        "label": "Philippine Viber Standard listing",
        "url": "https://www.zigwheels.ph/new-motorcycles/motorstar/viber/standard"
      },
      {
        "label": "Viber battery specifications",
        "url": "https://www.zigwheels.ph/new-motorcycles/motorstar/viber/specifications?amp=1"
      }
    ],
    "title": "MotorStar Viber Price Philippines",
    "seoTitle": "MotorStar Viber Price Philippines",
    "description": "The MotorStar Viber Standard has a ₱39,000 Philippine price reference. Check battery condition, charging costs and replacement cost before buying used."
  },
  {
    slug: "motorcycle-helmet-size-guide",
    kicker: "Helmet fit guide",
    title: "Motorcycle helmet size guide for Philippine riders",
    seoTitle: "Motorcycle Helmet Size Guide Philippines: How to Measure",
    description: "Learn how to measure your head for a motorcycle helmet, use a model-specific size chart, check fit and avoid choosing by brand size alone.",
    intro: "Helmet size starts with head circumference, but the number is only a starting point. Different helmet models can fit different head shapes, so measure first, use the exact model's chart and then check how the helmet sits on your head.",
    lastChecked: "2026-09-09",
    sections: [
      {
        heading: "How to measure your head for a motorcycle helmet",
        body: [
          "Use a soft measuring tape and keep it level around the widest part of your head. SHOEI's fitting instructions place the tape about 2 cm above the eyebrows, above the ears and around the most prominent point at the back of the head.",
          "Record the measurement in centimeters and compare it with the size chart for the exact helmet model you want. Do not assume that a Medium from one brand or product family will fit exactly like a Medium from another."
        ],
        bullets: ["Measure more than once and use a consistent result", "Keep hair in the way you normally wear it while riding", "Use the exact model's size chart", "If you fall between sizes, try both when possible"]
      },
      {
        heading: "What a correctly fitted helmet should feel like",
        body: [
          "A new helmet should feel snug around the crown and cheeks without creating a sharp pressure point. When you move the helmet, your skin should move with it rather than the shell sliding freely around your head.",
          "Wear the helmet for several minutes before deciding. A size that feels loose in the shop is unlikely to become tighter with use because comfort padding normally settles rather than expands."
        ],
        bullets: ["Cheek pads should contact the cheeks", "The crown should feel evenly supported", "The helmet should not rotate easily around your head", "The retention strap should fasten securely without uncomfortable pressure"]
      },
      {
        heading: "Head shape matters as much as the size label",
        body: [
          "Two riders with the same circumference can need different helmet models because internal head shape varies. A pressure point at the forehead or sides can be a shape mismatch rather than a reason to simply buy a larger helmet.",
          "This is why MotoIndex keeps model-specific size charts where a reliable source exists instead of publishing one universal brand chart."
        ]
      },
      {
        heading: "Recheck fit when buying online",
        body: [
          "An online size chart can narrow the choice, but it cannot confirm your head shape or cheek-pad fit. Confirm the seller's return or exchange policy before removing tags or protective film, and inspect the exact helmet when it arrives.",
          "For a helmet sold in the Philippines, also check the applicable PS or ICC conformity marking on the unit rather than relying only on the online listing."
        ]
      }
    ],
    faqs: [
      { question: "How do I know my motorcycle helmet size?", answer: "Measure your head circumference around the widest area, compare it with the exact model's size chart and then try the helmet on when possible. The size label alone does not confirm fit." },
      { question: "Should a new motorcycle helmet feel tight?", answer: "It should feel snug and stable without a sharp or painful pressure point. If the helmet moves easily while your head stays still, it may be too large." },
      { question: "Are helmet sizes the same across brands?", answer: "No. Size charts and internal shapes can vary by brand and model, so use the chart for the exact helmet rather than assuming a familiar letter size will fit." },
      { question: "What if I am between two helmet sizes?", answer: "Use the manufacturer's model-specific guidance and try both sizes when possible. Fit and head shape should decide rather than automatically choosing the larger size." }
    ],
    related: [
      { href: "/gear/helmets/finder", title: "Helmet Finder", description: "Filter checked helmets by size, type and price." },
      { href: "/gear/helmets/for-commuting", title: "Helmets for commuting", description: "Compare road-helmet formats for daily riding." },
      { href: "/guides/motorcycle-helmet-certification-philippines", title: "Helmet certification guide", description: "Understand PS, ICC and certification references." }
    ],
    sources: [
      { label: "SHOEI: How to choose a helmet and wear it correctly", url: "https://www.shoei-europe.com/wp-content/uploads/2020/11/How-to.pdf" },
      { label: "SHOEI 2026 helmet size chart", url: "https://www.shoei-europe.com/shop/media/pdf/df/a5/24/Shoei_Katalog_2026.pdf" },
      { label: "DTI-BPS PS and ICC marks", url: "https://bps.dti.gov.ph/product-certification/ps-and-icc-marks" }
    ]
  },
  {
    slug: "motorcycle-helmet-certification-philippines",
    kicker: "Philippine helmet buying guide",
    title: "Motorcycle helmet certification in the Philippines",
    seoTitle: "Motorcycle Helmet Certification Philippines: PS, ICC & ECE",
    description: "Understand PS and ICC marks for motorcycle helmets in the Philippines, how ECE references fit in, and what to verify on the exact helmet before buying.",
    intro: "For a Philippine helmet purchase, separate the local conformity check from overseas certification claims. DTI-BPS lists motorcycle helmets and visors under mandatory product certification and says covered products distributed in the Philippine market must bear the applicable PS mark or ICC sticker.",
    lastChecked: "2026-09-09",
    sections: [
      {
        heading: "PS mark and ICC sticker: what buyers should look for",
        body: [
          "The Bureau of Philippine Standards operates the Philippine Standard certification mark scheme and the Import Commodity Clearance certification scheme. Its consumer guidance says products covered by mandatory certification must carry the applicable PS mark or ICC sticker before distribution in the Philippine market.",
          "For riders, the practical step is simple: inspect the actual helmet being sold, not only a marketplace photo or a seller's text description. DTI-BPS also provides ways to verify ICC stickers and PS certification."
        ],
        bullets: ["Check the mark or sticker on the exact product or applicable packaging", "Do not treat a seller badge as certification evidence", "Use DTI-BPS verification resources if a marking looks questionable", "Keep the model and batch details if you need to verify a product"]
      },
      {
        heading: "Where ECE certification fits",
        body: [
          "ECE is a separate helmet homologation system used internationally. MotoIndex records ECE claims at the model level when a source explicitly states them, but an ECE label is not used as a substitute for the Philippine PS or ICC check.",
          "The current DTI-BPS helmet product-coverage page references PNS/UN ECE 22:2007 in its mandatory-certification framework. Because model certifications and local compliance can differ by market and batch, verify both the model information and the local conformity marking."
        ]
      },
      {
        heading: "Why certification must stay model-specific",
        body: [
          "A brand can sell many helmet families with different shells, markets and homologations. One certified model does not prove that every helmet carrying the same brand name has the same certification.",
          "MotoIndex therefore filters its ECE 22.06 collection from explicit model-level certification text instead of assigning a certification to an entire brand."
        ]
      },
      {
        heading: "A quick pre-purchase certification check",
        body: [
          "First confirm the exact brand and model. Then inspect the PS or ICC marking, read the certification label on the helmet, compare it with the seller's listing and check DTI-BPS resources if anything is unclear.",
          "Certification does not replace fit. A compliant helmet still needs the correct size, a secure retention system and a condition free from prior impact damage."
        ]
      }
    ],
    faqs: [
      { question: "What helmet certification is required in the Philippines?", answer: "DTI-BPS places motorcycle helmets and visors under mandatory product certification. Buyers should look for the applicable PS mark or ICC sticker on products distributed in the Philippine market." },
      { question: "What is the difference between PS and ICC?", answer: "They are different BPS conformity routes. The PS mark is associated with the Philippine Standard certification mark licensing scheme, while ICC is the Import Commodity Clearance certification scheme for imported products." },
      { question: "Is an ECE helmet automatically legal in the Philippines?", answer: "Do not rely on the ECE label by itself. For a Philippine purchase, also verify the applicable local PS or ICC conformity marking on the exact helmet." },
      { question: "Can I verify an ICC sticker?", answer: "DTI-BPS says ICC stickers can be checked through its ICC verification resources. Use the current BPS guidance if you are uncertain about a sticker." }
    ],
    related: [
      { href: "/gear/helmets/ece-22-06", title: "ECE 22.06 helmet models", description: "See checked models with explicit ECE 22.06 references." },
      { href: "/guides/motorcycle-helmet-size-guide", title: "Motorcycle helmet size guide", description: "Measure and check fit after certification." },
      { href: "/gear/helmets", title: "Motorcycle helmet catalog", description: "Browse checked helmet brands and models." }
    ],
    sources: [
      { label: "DTI-BPS: Helmets and their visors", url: "https://bps.dti.gov.ph/component/content/article?Itemid=111&id=101" },
      { label: "DTI-BPS: PS and ICC marks", url: "https://bps.dti.gov.ph/product-certification/ps-and-icc-marks" },
      { label: "DTI-BPS: Product certification schemes", url: "https://bps.dti.gov.ph/product-certification" },
      { label: "DTI-BPS: Helmet certification application requirements", url: "https://bps.dti.gov.ph/product-certification/ps-and-icc-application-requirements" }
    ]
  },
  {
    slug: "kawasaki-ninja-h2r-price-philippines",
    kicker: "H2R price research",
    title: "Kawasaki Ninja H2R price in the Philippines: what the listings miss",
    seoTitle: "Kawasaki Ninja H2R Price Philippines: Track-Only Status Explained",
    description: "Researching the Kawasaki Ninja H2R price in the Philippines? See why MotoIndex does not publish a made-up Philippine SRP, plus its track-only status and H2/H2R differences.",
    intro: "Searches for a Kawasaki Ninja H2R price in the Philippines are common, but a current Philippine retail SRP is not the same thing as converting an overseas MSRP. Kawasaki describes the H2R as a closed-course-only motorcycle, and its own historical release says it cannot be operated on public roads or issued a license plate. MotoIndex therefore does not invent a Philippine peso SRP where a current local retail price has not been verified.",
    lastChecked: "2026-10-02",
    sections: [
      {
        heading: "Is there a verified Kawasaki Ninja H2R price in the Philippines?",
        body: [
          "MotoIndex did not locate a current official Kawasaki Philippines retail price for the Ninja H2R in this update. Kawasaki's current US page lists a 2026 H2R MSRP in US dollars, but currency conversion is not a Philippine SRP and would ignore taxes, import costs, allocation and dealer terms.",
          "A historical Philippine review also reported that the H2R was not commercially made available in the Philippines after an extremely limited regional allocation. That history is useful context, but it should not be turned into a current local price claim."
        ]
      },
      {
        heading: "The Ninja H2R is track-only",
        body: [
          "Kawasaki currently describes the Ninja H2R as a closed-course-only hypersport motorcycle. Kawasaki Heavy Industries has also stated that the H2R cannot be operated on public roads or with general traffic and that a license plate cannot be obtained for it.",
          "That makes H2R ownership research fundamentally different from researching a normal road motorcycle: local availability, transport to a circuit, track rules, service requirements and parts support matter alongside purchase price."
        ]
      },
      {
        heading: "Do not confuse the H2R with the road-going Ninja H2",
        body: [
          "The Ninja H2 and H2 Carbon are road-focused, street-legal hypersport models in markets where they are sold, while the H2R is the closed-course version. Search results and seller posts sometimes shorten both names to 'H2', so confirm the exact model before using any price, horsepower or registration information.",
          "MotoIndex keeps its Philippine Ninja H2 Carbon motorcycle record separate from this H2R research guide to avoid mixing a road-bike price with a track-only machine."
        ]
      },
      {
        heading: "What a Philippine buyer should verify",
        body: [
          "Before treating any peso figure as an H2R price, ask for the exact model year, chassis documentation, original market, import and customs paperwork, service history, included track equipment and a written seller quotation.",
          "Do not use an overseas MSRP converted at today's exchange rate as proof of a local transaction price. For an H2R, provenance and legal-use limitations are part of the purchase decision."
        ],
        bullets: [
          "Confirm the exact H2R model year and VIN or chassis documentation",
          "Ask whether the figure is a local seller quote, landed cost or overseas MSRP conversion",
          "Verify import/customs documents and ownership history",
          "Plan for closed-course use rather than public-road registration",
          "Check Kawasaki-capable service and parts support before purchase"
        ]
      }
    ],
    faqs: [
      { question: "How much is a Kawasaki Ninja H2R in the Philippines?", answer: "MotoIndex does not publish a current Philippine SRP because it has not verified one from an official local retail source. Overseas MSRP figures can provide international context but should not be relabeled as a Philippine price." },
      { question: "Is the Kawasaki Ninja H2R street legal in the Philippines?", answer: "Kawasaki describes the H2R as closed-course only and has stated that it cannot be operated on public roads or issued a license plate. Buyers should verify current local rules and documentation for any specific imported unit." },
      { question: "What is the difference between the Ninja H2 and H2R?", answer: "The H2 is the road-going hypersport model, while the H2R is a more extreme closed-course-only version. Their prices, equipment, power figures and legal-use status should not be mixed." },
      { question: "Can I convert the US H2R MSRP to pesos to get the Philippine price?", answer: "A currency conversion is not a Philippine SRP. It excludes allocation, shipping, taxes, import costs, dealer margin and the terms of a specific local transaction." }
    ],
    related: [
      { href: "/motorcycles/kawasaki/ninja-h2", title: "Kawasaki Ninja H2 Carbon", description: "See the separate road-going Ninja H2 record tracked by MotoIndex." },
      { href: "/motorcycles/kawasaki", title: "Kawasaki motorcycles Philippines", description: "Compare Kawasaki motorcycles and published Philippine prices." },
      { href: "/recommendations/motorcycles-400cc-plus-philippines", title: "Big bikes Philippines", description: "Compare current 400cc+ road motorcycles with published Philippine price records." }
    ],
    sources: [
      { label: "Kawasaki Heavy Industries: Ninja H2/H2R launch and road-use limitation", url: "https://global.kawasaki.com/en/corp/newsroom/news/detail/?f=20180810_1441" },
      { label: "Kawasaki: current Ninja H2R closed-course model", url: "https://www.kawasaki.com/en-us/motorcycle/ninja/hypersport/ninja-h2r" },
      { label: "TopGear Philippines: 2018 Ninja H2R review and Philippine availability context", url: "https://www.topgear.com.ph/moto-sapiens/motorcycle-review/review-2018-kawasaki-ninja-h2r-a3459-20181218" }
    ]
  },

  {
    slug: "nwow-ebike-price-philippines",
    kicker: "NWOW e-bike price guide",
    title: "NWOW e-bike prices in the Philippines",
    seoTitle: "NWOW E-Bike Price Philippines 2026: Models & Prices",
    description: "Check NWOW e-bike prices in the Philippines, including current official product references and popular TK10, ARS and WSP market prices.",
    intro: "NWOW has substantial Philippine search demand, but its lineup mixes two-wheel electric scooters, tricycles and other electric vehicles. This guide keeps those formats separate and uses current Philippine price references rather than treating every NWOW product as a conventional motorcycle.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "What NWOW currently sells in the Philippines",
        body: [
          "NWOW Philippines currently lists electric two-wheel and multi-wheel products on its local site. Current examples on the official homepage include ERV2 at ₱42,800, ERVS4 at ₱66,800, ERVSD at ₱96,000 and EMC-GOLF2 at ₱128,000.",
          "Model availability and pricing can vary by area. NWOW product pages explicitly warn that listed prices may apply only to selected Luzon areas, so a branch quote remains necessary before purchase."
        ],
        bullets: ["Confirm whether the unit is two-wheel, three-wheel or four-wheel", "Ask for the branch-specific cash price", "Verify battery specification and warranty", "Confirm registration and road-use requirements for the exact unit"]
      },
      {
        heading: "NWOW TK10, ARS and WSP price searches",
        body: [
          "TK10, ARS and WSP are among the most searched NWOW names in the Philippines. Current comparison-market references list TK10 around ₱38,800 and ARS around ₱34,000, while a Philippine specialist retailer lists WSP around ₱43,000.",
          "Treat third-party prices as market observations, not manufacturer-wide SRPs. Stock, battery version, branch location, financing and promotions can change the transaction price."
        ]
      },
      {
        heading: "Why MotoIndex does not mix NWOW with gasoline motorcycles",
        body: [
          "Electric scooters and tricycles have different decision variables from gasoline motorcycles: motor wattage, battery voltage and capacity, charging time, usable range, charger availability and battery replacement cost matter more than engine displacement.",
          "MotoIndex therefore connects NWOW research to its electric-mobility tools instead of forcing every unit into a cc-based motorcycle comparison."
        ]
      }
    ],
    faqs: [
      { question: "How much is an NWOW e-bike in the Philippines?", answer: "Prices vary by model and area. Current official NWOW Philippines examples range from roughly ₱42,800 for ERV2 to ₱128,000 for EMC-GOLF2, while popular models such as TK10 and ARS have separate market price references." },
      { question: "How much is the NWOW TK10?", answer: "Current Philippine comparison listings place the TK10 at about ₱38,800. Confirm the exact branch price, battery specification and financing terms before purchase." },
      { question: "How much is the NWOW ARS?", answer: "Current Philippine comparison listings place the ARS at about ₱34,000, while retailer pricing can differ. Confirm the exact unit and branch quote." },
      { question: "Are all NWOW vehicles motorcycles?", answer: "No. NWOW sells two-wheel electric scooters as well as three-wheel and four-wheel electric vehicles, so the exact model and vehicle classification matter." }
    ],
    related: [
      { href: "/motorcycles/electric", title: "Electric motorcycles Philippines", description: "Compare MotoIndex electric-mobility research and current model coverage." },
      { href: "/tools/electric-motorcycle-charging-cost", title: "Charging cost calculator", description: "Estimate electricity cost for an electric two-wheeler." },
      { href: "/tools/electric-motorcycle-range-calculator", title: "Electric range calculator", description: "Model range assumptions before choosing an EV." }
    ],
    sources: [
      { label: "NWOW Philippines official product catalog", url: "https://www.nwow.com.ph/" },
      { label: "NWOW Philippines EP product page and regional price disclaimer", url: "https://www.nwow.com.ph/Product-Details.html?product_id=595" },
      { label: "Philippine NWOW retailer model list", url: "https://www.ebikeandecarsuperstore.com/nwow-models" }
    ]
  },
  {
    slug: "skygo-motorcycle-price-philippines",
    kicker: "Skygo price guide",
    title: "Skygo motorcycle prices in the Philippines",
    seoTitle: "Skygo Motorcycle Price Philippines 2026: Models & Price List",
    description: "See current Skygo motorcycle prices in the Philippines, including Earl, Boss 150 and the official Skygo model price range.",
    intro: "Skygo's official Philippine catalog currently lists 13 motorcycles with published prices. This guide targets the broad Skygo motorcycle and price-list searches while keeping individual model claims tied to Skygo's own current product pages.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "Current Skygo motorcycle price range",
        body: [
          "Skygo's current official shop lists models from the Prince 125 at ₱43,000 through the Bolt 150 at ₱115,000. Other listed models include Wizard, King, Hero, Boss 150, Earl, Blink, Stallion, Lance 150 and KPV.",
          "The official list is more useful than an undated marketplace roundup because it exposes the current catalog and published price on the same source."
        ],
        bullets: ["Prince 125: ₱43,000", "Boss 150: ₱55,000", "Earl: ₱55,000", "KPV: ₱109,800", "Bolt 150: ₱115,000"]
      },
      {
        heading: "Skygo Earl 150",
        body: [
          "Skygo's official Earl page lists a 150cc single-cylinder air-cooled four-stroke engine, 106 kg dry weight, 780 mm seat height, 14 L fuel tank and ₱55,000 SRP.",
          "The model is positioned around a classic look, so buyers searching for Earl 150 should compare price, rider fit, parts availability and the exact dealer financing terms rather than relying only on styling."
        ]
      },
      {
        heading: "Skygo Boss 150",
        body: [
          "Skygo's official Boss 150 page lists ₱55,000 SRP, 129 kg dry weight, 780 mm seat height, 10.5 L fuel tank, front disc brake and tubeless tires.",
          "Skygo states that 12-, 24- and 36-month installment terms are available, but the final downpayment and monthly amount should be confirmed with the selling branch."
        ]
      }
    ],
    faqs: [
      { question: "How much is a Skygo motorcycle in the Philippines?", answer: "Skygo's current official catalog spans roughly ₱43,000 to ₱115,000 depending on model. The exact branch quote and financing can differ." },
      { question: "How much is the Skygo Earl 150?", answer: "Skygo currently lists the Earl at ₱55,000 SRP with a 150cc engine." },
      { question: "How much is the Skygo Boss 150?", answer: "Skygo currently lists the Boss 150 at ₱55,000 SRP." },
      { question: "Does Skygo offer installment?", answer: "Skygo's official Earl and Boss pages state that 12-, 24- and 36-month installment options are available. Confirm the required downpayment, fees and monthly amount with the branch." }
    ],
    related: [
      { href: "/motorcycles", title: "Motorcycle price list Philippines", description: "Compare MotoIndex's current motorcycle catalog by price and category." },
      { href: "/recommendations/motorcycles-under-100k", title: "Motorcycles under ₱100K", description: "Compare current budget motorcycles with verified model data." },
      { href: "/tools/motorcycle-loan-calculator", title: "Motorcycle loan calculator", description: "Estimate downpayment and monthly payments using your own assumptions." }
    ],
    sources: [
      { label: "Skygo official motorcycle catalog", url: "https://www.skygo.com.ph/index.php/shop/" },
      { label: "Skygo official Earl product page", url: "https://www.skygo.com.ph/index.php/product/earl/" },
      { label: "Skygo official Boss 150 product page", url: "https://www.skygo.com.ph/index.php/product/boss-150/" }
    ]
  },
  {
    slug: "harley-davidson-price-philippines",
    kicker: "Harley-Davidson price guide",
    title: "Harley-Davidson prices in the Philippines",
    seoTitle: "Harley-Davidson Price Philippines 2026: Models & Price List",
    description: "Research Harley-Davidson motorcycle prices in the Philippines for 2026, including Nightster, Sportster S, cruiser and touring price ranges.",
    intro: "Harley-Davidson searches in the Philippines are strongly price-led. Current Philippine market references place the 2026 lineup from about ₱799,000 for the Nightster to ₱4.35 million for the CVO Road Glide, with Sportster, cruiser, touring and adventure models between them.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "Harley-Davidson Philippines 2026 price range",
        body: [
          "Current Philippine price references list the Nightster at ₱799,000 as the lowest-priced new Harley-Davidson and the CVO Road Glide at ₱4.35 million at the top of the range.",
          "The lineup spans Sport, Cruiser, Touring, Adventure Touring and three-wheel models, so price comparisons should stay within the intended use case rather than treating the entire brand as one class."
        ],
        bullets: ["Nightster: ₱799,000", "Nightster Special: ₱835,000", "Sportster S: ₱959,000", "Street Bob: ₱1.38M", "Pan America 1250: ₱1.38M"]
      },
      {
        heading: "Harley-Davidson Sportster price in the Philippines",
        body: [
          "The Sportster S is currently listed around ₱959,000 in Philippine price references, while the Nightster and Nightster Special sit below it as the lower-priced Revolution Max entries.",
          "Before paying a reservation or financing fee, confirm the model year, color, dealer stock, insurance, registration and final on-road quotation."
        ]
      },
      {
        heading: "Why dealer verification matters on premium motorcycles",
        body: [
          "Large-displacement premium motorcycles can have meaningful differences between published list price and final transaction cost because of model year, allocation, accessories, insurance and dealer-specific offers.",
          "Use the published figure to shortlist, then request a written quote from an authorized Philippine dealer for the exact unit."
        ]
      }
    ],
    faqs: [
      { question: "How much is a Harley-Davidson in the Philippines?", answer: "Current 2026 Philippine references range from about ₱799,000 for the Nightster to ₱4.35 million for the CVO Road Glide." },
      { question: "What is the cheapest Harley-Davidson in the Philippines?", answer: "The Nightster is currently listed at about ₱799,000 and is the lowest-priced model in current Philippine 2026 price lists." },
      { question: "How much is the Harley-Davidson Sportster S?", answer: "Current Philippine 2026 references list the Sportster S at about ₱959,000." },
      { question: "Should I treat an online Harley price as the final dealer price?", answer: "No. Confirm the exact model year, stock, accessories, registration, insurance and dealer quotation before purchase." }
    ],
    related: [
      { href: "/recommendations/cruiser-motorcycles-philippines", title: "Cruiser motorcycles Philippines", description: "Compare current cruiser alternatives using MotoIndex model data." },
      { href: "/recommendations/motorcycles-1000cc-plus-philippines", title: "1000cc+ motorcycles", description: "Compare large-displacement motorcycles by price, output, weight and fit." },
      { href: "/motorcycles", title: "Motorcycle price list Philippines", description: "Browse MotoIndex's current model catalog." }
    ],
    sources: [
      { label: "YugaMoto Harley-Davidson Philippines 2026 price list", url: "https://moto.yugatech.com/motorcycle/harley-davidson-philippines-price-list-2026/" },
      { label: "ZigWheels Harley-Davidson Philippines 2026 price list", url: "https://www.zigwheels.ph/new-motorcycles/harley-davidson" },
      { label: "Harley-Davidson Philippines market overview", url: "https://www.carmudi.com.ph/new-motorcycles/harley-davidson/" }
    ]
  },
  {
    slug: "moped-vs-scooter-underbone-philippines",
    kicker: "Motorcycle terminology",
    title: "Moped vs scooter vs underbone in the Philippines",
    seoTitle: "Moped Philippines: Moped vs Scooter vs Underbone Explained",
    description: "What does moped mean in the Philippines? Compare mopeds, scooters and underbone motorcycles so you can search and shop using the correct vehicle type.",
    intro: "The word moped gets searched heavily, but Philippine listings often use scooter, underbone or e-bike for vehicles that users casually call mopeds. Knowing the distinction prevents a generic moped search from sending you to the wrong motorcycle type.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "What is a moped?",
        body: [
          "Traditionally, a moped is a low-powered two-wheeler associated with pedals or moped-style construction. Modern usage varies by country, and many riders use the word loosely for small automatic motorcycles or electric two-wheelers.",
          "In the Philippines, mainstream motorcycle catalogs more commonly classify small two-wheelers as scooters, underbones, business motorcycles or electric vehicles rather than using moped as a primary product category."
        ]
      },
      {
        heading: "Moped vs scooter",
        body: [
          "A scooter normally has a step-through body and automatic transmission, with the engine or electric drive integrated around the rear section. Philippine examples include common 110cc to 160cc commuter scooters.",
          "If your search goal is an easy automatic city motorcycle, the scooter category is usually more useful than searching only for moped."
        ]
      },
      {
        heading: "Moped vs underbone",
        body: [
          "An underbone uses a motorcycle-style frame with a low central step area and typically larger wheels than a scooter. Many popular Philippine commuter motorcycles fall into the underbone category.",
          "If you want models such as sport underbones or semi-automatic commuter motorcycles, use the underbone guide rather than assuming they are mopeds."
        ],
        bullets: ["Automatic city use: start with scooters", "Light manual or semi-automatic commuters: check underbones", "Electric two-wheelers: check electric vehicle classification", "Always verify LTO registration requirements for the exact vehicle"]
      }
    ],
    faqs: [
      { question: "What is a moped in the Philippines?", answer: "Moped is often used loosely, but Philippine motorcycle catalogs more commonly use categories such as scooter, underbone and electric vehicle. Check the exact vehicle design and registration classification." },
      { question: "Is a scooter the same as a moped?", answer: "Not necessarily. A scooter is a distinct vehicle layout and can have much more power than a traditional moped." },
      { question: "Is an underbone a moped?", answer: "No. Underbones are a separate motorcycle format even though casual language sometimes mixes the terms." },
      { question: "Where should I compare small motorcycles?", answer: "Use MotoIndex's scooter, underbone and below-150cc guides so the vehicles are compared within the correct format." }
    ],
    related: [
      { href: "/motorcycles/scooters", title: "Scooters Philippines", description: "Compare current scooter prices and models." },
      { href: "/recommendations/best-underbone-motorcycles-philippines", title: "Underbone motorcycles Philippines", description: "Compare current underbones by price, weight and specifications." },
      { href: "/recommendations/motorcycles-below-150cc-philippines", title: "Motorcycles below 150cc", description: "Compare small-displacement Philippine motorcycles across categories." }
    ],
    sources: [
      { label: "Honda Philippines motorcycle catalog", url: "https://www.hondaph.com/motorcycle/list" },
      { label: "MotoIndex current motorcycle taxonomy and model data", url: "https://motoindexph.com/motorcycles" }
    ]
  },


  {
    slug: "lambretta-price-philippines",
    kicker: "Lambretta Philippines guide",
    title: "Lambretta prices in the Philippines",
    seoTitle: "Lambretta Price Philippines 2026: X300, G350 & Current Models",
    description: "Research Lambretta prices in the Philippines, including current X300 and G350 availability, price-on-request status and the limited X300 Casa Lambretta price.",
    intro: "Lambretta is currently visible in the Philippine market, but the standard X300 and G350 do not have an official public Philippine price in the main comparison listings MotoIndex checked. This page keeps that uncertainty explicit instead of turning overseas or converted prices into a local SRP.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "What is the current Lambretta price in the Philippines?",
        body: [
          "Current Philippine comparison listings show both the Lambretta X300 and G350 as available but price-on-request rather than publishing a standard peso SRP. That means the useful next step is a dealer quote for the exact model, model year and color.",
          "A third-party 2026 price table may show peso estimates, but MotoIndex does not treat converted or unverified figures as an official Philippine retail price."
        ],
        bullets: ["X300: current Philippine listing, price on request", "G350: current Philippine listing, price on request", "Ask for model year and exact variant", "Request the written cash and financing quote separately"]
      },
      {
        heading: "Lambretta X300 Casa price in the Philippines",
        body: [
          "The limited-edition X300 Casa Lambretta was launched in the Philippines in November 2025 with a starting price of ₱409,900. Only 36 units were allocated to the Philippine market according to the launch coverage.",
          "That limited-edition price should not be reused as the standard X300 price. Collector editions, standard models and later dealer stock need separate price references."
        ]
      },
      {
        heading: "X300 vs G350",
        body: [
          "Current Philippine comparison references list the X300 as a 275cc CVT scooter and the G350 as a 330cc CVT scooter. They occupy different engine and price positions even when a public local SRP is unavailable.",
          "For a real buying comparison, confirm the dealer's current cash price, warranty, parts availability, service location, insurance cost and exact unit specifications before deciding."
        ]
      }
    ],
    faqs: [
      { question: "How much is a Lambretta in the Philippines?", answer: "Current Philippine listings for the standard X300 and G350 are price on request. MotoIndex does not publish an invented local SRP when the current public price is unavailable." },
      { question: "How much is the Lambretta X300 in the Philippines?", answer: "The standard X300 is currently listed as price on request. The limited X300 Casa Lambretta launched in the Philippines at ₱409,900 in November 2025, but that collector edition price should not be used as the standard X300 price." },
      { question: "How much is the Lambretta G350 in the Philippines?", answer: "Current Philippine comparison listings show the G350 as price on request. Ask a Lambretta dealer for the exact current cash and financing quote." },
      { question: "Is Lambretta available in the Philippines?", answer: "Yes. Current Philippine motorcycle listings include the X300 and G350, and the limited X300 Casa Lambretta received a Philippine allocation in 2025." }
    ],
    related: [
      { href: "/motorcycles/scooters", title: "Scooters in the Philippines", description: "Compare current scooters by price, engine, weight and rider fit." },
      { href: "/recommendations/maxi-scooters-philippines", title: "Maxi scooters Philippines", description: "Compare larger automatic scooters using MotoIndex model data." },
      { href: "/tools/motorcycle-loan-calculator", title: "Motorcycle loan calculator", description: "Model a dealer quote using your own downpayment, rate and term." }
    ],
    sources: [
      { label: "MotoPinas: X300 Casa Lambretta Philippine launch and ₱409,900 price", url: "https://www.motopinas.com/motorcycle-news/limited-edition-lambretta-x300-now-in-the-ph-starts-at-php-409-900.html" },
      { label: "ZigWheels Philippines: Lambretta X300 current price-on-request listing", url: "https://www.zigwheels.ph/new-motorcycles/lambretta/x300/price" },
      { label: "ZigWheels Philippines: Lambretta G350 current price-on-request listing", url: "https://www.zigwheels.ph/new-motorcycles/lambretta/g350" }
    ]
  },
  {
    slug: "tvs-motorcycle-philippines",
    kicker: "TVS Philippines guide",
    title: "TVS motorcycles and scooters in the Philippines",
    seoTitle: "TVS Motorcycle Philippines 2026: iQube Price & Ntorq Status",
    description: "Check the current TVS Philippines lineup, TVS iQube price and specs, plus the current Philippine availability status of the TVS Ntorq 125.",
    intro: "TVS has meaningful Philippine search demand, but global TVS model pages can be mistaken for local availability. This guide separates the current official TVS Philippines catalog from models such as the Ntorq 125 that appear on TVS pages for other countries.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "What TVS currently lists in the Philippines",
        body: [
          "The current official TVS Philippines product catalog lists the TVS iQube electric scooter plus the King Deluxe and Kargo three-wheelers. MotoIndex uses that local catalog as the primary availability reference rather than assuming the wider global TVS range is officially sold here.",
          "For two-wheel buyers, the iQube is the current official Philippine scooter product visible on TVS's local site."
        ],
        bullets: ["TVS iQube: current Philippine electric scooter", "King Deluxe: current Philippine three-wheeler", "Kargo: current Philippine three-wheeler", "Check the Philippine TVS catalog before treating a global TVS model as locally current"]
      },
      {
        heading: "TVS iQube price in the Philippines",
        body: [
          "TVS's Philippine iQube product page currently shows an SRP of ₱99,800. The same page lists a 3.4 kWh battery, 100 km stated range, 78 km/h top speed and 0–80% charging time of about 4.5 hours.",
          "Price and specifications can change, so confirm the exact dealer quote, warranty, charger inclusion and registration processing before paying."
        ]
      },
      {
        heading: "Is the TVS Ntorq 125 officially listed in the Philippines?",
        body: [
          "The Ntorq 125 is a real TVS scooter and appears on TVS websites for other markets, but it is not currently listed in the official TVS Philippines product catalog checked by MotoIndex on October 4, 2026.",
          "That does not prove that no private, grey-market or old-stock unit exists. It means MotoIndex should not present the Ntorq 125 as a current official Philippine model without a local TVS source."
        ]
      }
    ],
    faqs: [
      { question: "What TVS motorcycles are available in the Philippines?", answer: "The current official TVS Philippines catalog lists the iQube electric scooter plus the King Deluxe and Kargo three-wheelers." },
      { question: "How much is the TVS iQube in the Philippines?", answer: "The current official TVS Philippines iQube page lists an SRP of ₱99,800. Confirm the current dealer quote before purchase." },
      { question: "Is the TVS Ntorq 125 available in the Philippines?", answer: "The Ntorq 125 is not currently listed in the official TVS Philippines product catalog MotoIndex checked on October 4, 2026. Verify any locally offered unit's source, warranty and registration status." },
      { question: "Why does the TVS global site show more motorcycles than the Philippine site?", answer: "TVS sells different lineups by country. A model appearing on another country's TVS site is not proof of current official Philippine availability." }
    ],
    related: [
      { href: "/motorcycles/electric", title: "Electric scooters Philippines", description: "Compare current verified Philippine electric scooter research." },
      { href: "/motorcycles/scooters", title: "Scooters Philippines", description: "Compare the wider current scooter market by price and specifications." },
      { href: "/tools/motorcycle-loan-calculator", title: "Motorcycle loan calculator", description: "Estimate monthly payments from a current dealer quote." }
    ],
    sources: [
      { label: "TVS Motor Philippines current product catalog", url: "https://www.tvsmotor.com/en/ph/our-products" },
      { label: "TVS Motor Philippines iQube product page", url: "https://www.tvsmotor.com/en/ph/our-products/tvs-iqube" },
      { label: "TVS Motor Philippines homepage", url: "https://www.tvsmotor.com/en/ph" }
    ]
  },


  {
    slug: "hatasu-ebike-price-philippines",
    kicker: "Hatasu e-bike guide",
    title: "Hatasu e-bike prices in the Philippines",
    seoTitle: "Hatasu E-Bike Philippines 2026: Prices, Models & Buying Guide",
    description: "Research Hatasu e-bike prices in the Philippines, including current Kumi, Nero, Haru, Aya and other retail-market references with buyer caveats.",
    intro: "Hatasu has strong Philippine e-bike search demand, but current prices vary by retailer, location and model generation. MotoIndex keeps current Philippine retail observations separate from fixed national-SRP claims when a single official price source is not available.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "Current Hatasu e-bike price references",
        body: [
          "Current Philippine market references place Hatasu two-wheel e-bikes such as Kumi and Nero around the lower end of the brand's range, while larger Aya, Hero, Haru and Buggy products sit higher depending on retailer and configuration.",
          "ZigWheels currently lists Kumi at ₱19,990 and Nero at ₱24,990. EMCOR's current Hatasu catalog shows retailer-specific ranges, including Kumi 2023 around ₱23,036–₱28,469 and Nero Lite around ₱26,775–₱32,031."
        ],
        bullets: ["Kumi: compare national-market and retailer-specific price references", "Nero / Nero Lite: confirm exact model name and battery setup", "Haru, Aya, Hero and Buggy: check whether the unit is two-wheel, three-wheel or utility-focused", "Ask for warranty, charger and registration requirements before purchase"]
      },
      {
        heading: "Why Hatasu prices can differ",
        body: [
          "E-bike pricing can change by battery specification, model generation, branch location, financing partner, delivery area and promotion. A retailer price range should not automatically be treated as the brand's national SRP.",
          "Compare the exact model code and battery configuration before using a price from one seller to judge another listing."
        ]
      },
      {
        heading: "Hatasu e-bike financing and ownership",
        body: [
          "Some Philippine retailers offer installment or BNPL options on Hatasu e-bikes. Compare the total repayment, downpayment, term and fees rather than choosing only by the lowest monthly figure.",
          "Before purchase, confirm battery warranty, charger replacement cost, parts support, service location and the exact LTO or local-road classification that applies to the unit."
        ]
      }
    ],
    faqs: [
      { question: "How much is a Hatasu e-bike in the Philippines?", answer: "Prices vary by exact model, battery setup, retailer and location. Current market references place small two-wheel models such as Kumi and Nero in roughly the ₱20,000–₱32,000 range, while larger models can cost substantially more." },
      { question: "How much is the Hatasu Kumi?", answer: "ZigWheels currently lists Kumi at ₱19,990, while EMCOR's current Kumi 2023 retailer listing shows roughly ₱23,036–₱28,469 depending on location and terms." },
      { question: "How much is the Hatasu Nero?", answer: "ZigWheels currently lists Nero at ₱24,990, while EMCOR's Nero Lite retail range is roughly ₱26,775–₱32,031." },
      { question: "Should I compare Hatasu e-bikes only by price?", answer: "No. Compare the exact battery, charger, warranty, parts support, service location, range claim and applicable road-use or registration requirements." }
    ],
    related: [
      { href: "/motorcycles/electric", title: "Electric scooters Philippines", description: "Compare current verified electric motorcycle and scooter research." },
      { href: "/guides/nwow-ebike-price-philippines", title: "NWOW e-bike prices", description: "Compare another high-demand Philippine e-bike brand." },
      { href: "/tools/electric-motorcycle-charging-cost", title: "Electric charging cost calculator", description: "Estimate charging costs using your electricity rate." }
    ],
    sources: [
      { label: "ZigWheels Hatasu Philippines price list", url: "https://www.zigwheels.ph/new-motorcycles/hatasu" },
      { label: "EMCOR current Hatasu retail catalog", url: "https://emcor.com.ph/brand/hatasu/" },
      { label: "EMCOR Hatasu electric-bike catalog", url: "https://emcor.com.ph/product-category/electric-bike/hatasu-electric-bike/" }
    ]
  },


  {
    slug: "voge-motorcycle-philippines",
    kicker: "VOGE Philippines guide",
    title: "VOGE motorcycles in the Philippines",
    seoTitle: "VOGE Motorcycle Philippines 2026: Models, Prices & Specs",
    description: "See the current VOGE Philippines motorcycle lineup, including DS900X, 525DSX, 525R, 525RR, 300 Rally and scooter models with official prices.",
    intro: "VOGE now has a substantial official Philippine model catalog spanning adventure, naked, sport, classic, cruiser and scooter categories. This guide uses VOGE Philippines' own current catalog so broad brand searches lead to a verified local lineup rather than an imported-market list.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "Current VOGE motorcycle prices in the Philippines",
        body: [
          "VOGE Philippines currently publishes a broad local lineup with prices for many models. Current examples include the SR150GT at ₱115,000, 300 AC at ₱170,000, 300 ACX and 300 ACT at ₱180,000, 300 DS at ₱200,000, 300 Rally at ₱210,000, 525R at ₱330,000, 650 DS at ₱340,000, 525RR at ₱350,000, 525ACX at ₱360,000, 525DSX at ₱380,000 and DS900X at ₱630,000.",
          "Several newer or specialty models are listed without a public peso price, so MotoIndex does not invent one. Confirm current dealer stock and the written final quote for the exact unit."
        ],
        bullets: ["SR150GT: ₱115,000", "300 AC: ₱170,000", "300 Rally: ₱210,000", "525R: ₱330,000", "525DSX: ₱380,000", "DS900X: ₱630,000"]
      },
      {
        heading: "Adventure motorcycles are a major part of the VOGE lineup",
        body: [
          "The Philippine catalog includes the 300 DS, 300 Rally, 525DSX, 650 DS and DS900X across different adventure and rally-oriented price points.",
          "Do not choose only from engine size. Compare seat height, curb or dry weight, wheel setup, ground clearance, fuel capacity, ABS and the percentage of your riding that is actually paved."
        ]
      },
      {
        heading: "VOGE sport, naked, classic and scooter choices",
        body: [
          "The current local catalog also includes machines such as the 525R naked bike, 525RR sport bike, 300 AC/ACX/ACT classic-road models and SR-series scooters.",
          "Because the lineup is broad, start with category and budget, then verify the exact model's current price and dealer availability."
        ]
      }
    ],
    faqs: [
      { question: "Is VOGE available in the Philippines?", answer: "Yes. VOGE Philippines currently publishes a local motorcycle catalog and dealer network covering adventure, naked, sport, classic, cruiser and scooter categories." },
      { question: "How much is a VOGE motorcycle in the Philippines?", answer: "Current published prices vary widely by model. Examples range from ₱115,000 for the SR150GT to ₱630,000 for the DS900X, while some models are listed without a public price." },
      { question: "How much is the VOGE 525R?", answer: "VOGE Philippines currently lists the 525R at ₱330,000." },
      { question: "How much is the VOGE DS900X?", answer: "VOGE Philippines currently lists the DS900X at ₱630,000." }
    ],
    related: [
      { href: "/recommendations/adventure-touring-motorcycles-philippines", title: "Adventure motorcycles Philippines", description: "Compare adventure-touring motorcycles across brands." },
      { href: "/recommendations/naked-motorcycles-philippines", title: "Naked motorcycles Philippines", description: "Compare current naked-road motorcycles by price and specifications." },
      { href: "/tools/motorcycle-loan-calculator", title: "Motorcycle loan calculator", description: "Model a current dealer quote with your own downpayment and loan term." }
    ],
    sources: [
      { label: "VOGE Philippines official model catalog", url: "https://www.vogephilippines.com/all-products" },
      { label: "VOGE Philippines official homepage and dealer network", url: "https://www.vogephilippines.com/" }
    ]
  },
  {
    slug: "italjet-price-philippines",
    kicker: "Italjet Philippines guide",
    title: "Italjet price and availability in the Philippines",
    seoTitle: "Italjet Philippines 2026: Dragster Price, Specs & Dealer Info",
    description: "Research Italjet Philippines availability, the Dragster 200's current ₱360,000 market price, specifications and official Philippine distributor context.",
    intro: "Italjet has an active Philippine owner community and official distributor relationship, while current Philippine comparison listings center on the Dragster 200. This guide separates that local market evidence from newer global Italjet models that do not yet have a confirmed Philippine price.",
    lastChecked: "2026-10-04",
    sections: [
      {
        heading: "Italjet Dragster 200 price in the Philippines",
        body: [
          "Current Philippine comparison-market listings place the Italjet Dragster 200 at ₱360,000. The same listings describe a 200cc CVT scooter with 20 hp, 17 Nm, 770 mm seat height and ABS-equipped disc brakes.",
          "Treat the ₱360,000 figure as a current Philippine market reference and confirm the exact dealer quote, model year, warranty and registration package before purchase."
        ]
      },
      {
        heading: "Is Italjet officially represented in the Philippines?",
        body: [
          "Italjet's own current dealer finder includes the Philippines as a country option, and Italjet has published a 2026 feature about its Philippine owner community.",
          "In that official feature, Italjet identifies Access Plus as its Philippine distributor. This gives the brand stronger local-market evidence than an isolated grey-market listing."
        ]
      },
      {
        heading: "Do not assume every new global Italjet is already a Philippine model",
        body: [
          "Italjet's global range now includes newer Dragster 125/200/300 and Dragster 459 products, plus the Roadster 400 Founders Edition. Global availability or European pricing is not the same as a current Philippine retail launch.",
          "MotoIndex will keep Philippine price claims tied to locally supported evidence rather than converting overseas prices."
        ]
      }
    ],
    faqs: [
      { question: "How much is an Italjet in the Philippines?", answer: "Current Philippine listings center on the Italjet Dragster 200 at about ₱360,000. Confirm the exact dealer quote before purchase." },
      { question: "Is Italjet available in the Philippines?", answer: "Yes. Italjet's official dealer system includes the Philippines, and Italjet identifies Access Plus as its Philippine distributor in a current brand feature." },
      { question: "How much is the Italjet Dragster 200?", answer: "Current Philippine comparison listings place the Dragster 200 at ₱360,000." },
      { question: "Is the Italjet Dragster 459 already priced in the Philippines?", answer: "MotoIndex has not found a confirmed current Philippine price for the newer Dragster 459, so it should not be presented with a converted overseas price." }
    ],
    related: [
      { href: "/motorcycles/scooters", title: "Scooters Philippines", description: "Compare the wider Philippine scooter market." },
      { href: "/recommendations/maxi-scooters-philippines", title: "Maxi scooters Philippines", description: "Compare larger premium automatic scooters." },
      { href: "/tools/motorcycle-loan-calculator", title: "Motorcycle loan calculator", description: "Estimate financing using the exact dealer cash price." }
    ],
    sources: [
      { label: "Italjet official Philippine community and distributor feature", url: "https://italjet.com/blogs/italjet-news/riding-with-the-italjet-philippines-community" },
      { label: "Italjet official dealer finder", url: "https://italjet.com/pages/italjet-dealer-finder" },
      { label: "ZigWheels Philippines current Dragster price and specification listing", url: "https://www.zigwheels.ph/new-motorcycles/italjet/dragster" }
    ]
  },
  ...seoGapGuides2026,
  ...transportGuides2026,
  ...transportGuidesWave2,
  ...transportGuidesWave3,
];

export function getEditorialGuide(slug: string) {
  return editorialGuides.find((guide) => guide.slug === slug);
}
