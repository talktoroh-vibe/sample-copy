import { Article } from "./types";

export const initialArticles: Article[] = [
  // POLITICS & LEAD FRONT PAGE
  {
    id: "lead-war-expands",
    title: "Third U.S. Service Member Is Killed as War Expands",
    bullets: [
      "Iran shipped billions in oil during the cease-fire, analysts say.",
      "Israel watches tensely as the U.S.-Iran fighting escalates across the region.",
      "The U.S. is sending more warplanes to the Middle East, officials say."
    ],
    content: "A third U.S. service member has been killed as conflict continues to escalate in the Middle East. Analysts suggest that complex geopolitical movements, including oil shipments and tactical re-deployments, are driving the current crisis. Senior military officials are warning that the escalation could pull regional actors into a broader confrontation. Both defense and diplomatic departments are working around the clock to mitigate further security incidents, although the deployment of additional tactical warplanes indicates readiness for further conflict if escalation persists.",
    category: "politics",
    isMainLead: true,
    isLive: true,
    date: "July 19, 2026, 10:04 p.m. ET"
  },
  {
    id: "oil-prices-90",
    title: "Oil Prices Cross $90 a Barrel",
    content: "Global crude oil prices spiked past $90 a barrel on Sunday, reaching heights not seen in over a year. The sudden increase follows fresh tensions in the Middle East and reports of disruptions to key shipping lanes. Energy economists warn that sustained prices at this level could trigger renewed inflationary pressures across major global economies.",
    category: "politics",
    isSecondary: true,
    readTime: "2 min read"
  },
  {
    id: "spain-world-cup",
    title: "Spain Wins World Cup Final Over Argentina in Extra Time",
    summary: "Ferran Torres scored the only goal while Argentina was down a player, dethroning the reigning champions in what is likely to be Lionel Messi’s last World Cup.",
    content: "In a stunning World Cup final defined by defensive masterclasses and high-stakes drama, Spain emerged victorious in extra time. Ferran Torres struck the decisive blow in the 108th minute, taking advantage of a numerical superiority after an Argentinian midfielder was sent off. The defeat marks a poignant end to Lionel Messi’s legendary World Cup career, as Spain celebrates its first world title in sixteen years. The tactical discipline of the Spanish side proved impenetrable, frustrating Argentina's counter-attacking threats until the final whistle.",
    category: "politics",
    byline: "FROM THE ATHLETIC",
    isHero: true,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_DU13Y_Qf4Gf0C6zSjQeotSgoZGOd6y_iXH5ZYTByIaEUrEVrkYEqrzmvzJsQWK8XkeQf0jyhcL2GSrBIDnAMx9PFvPTe_rVtlJpIRHNKvRrEQLFjBuIxFWSKs0RS2W8cTGA1vR2GjN6Y9C7Q6HtrNclrp1fajHOeFcCRPXSrV6GwUNZXx6mVQ7xBQ01tR_UrXgtH0HwOztV5FU7efulqvdmeHf4TRxeHv5VnG1JhUJIFE9-oNI3GHQ6icdHIHgpnCGTv-bq2rMmN",
    caption: "A satellite image of the Muwaffaq Salti Air Base, in Azraq, Jordan, which on Friday came under Iranian fire."
  },
  {
    id: "mbappe-golden-boot",
    title: "Kylian Mbappé Wins Golden Boot Over Lionel Messi",
    content: "With an outstanding individual performance throughout the tournament, French forward Kylian Mbappé has secured the Golden Boot, finishing as the World Cup's top goalscorer. Mbappé's crucial hat-trick earlier in the knockout rounds set him apart, cementing his legacy as one of the most prolific goalscorers of his generation, edging out Lionel Messi in the tournament statistics.",
    category: "politics",
    byline: "From The Athletic",
    isSecondary: true
  },
  {
    id: "world-cup-halftime",
    title: "First World Cup Halftime Show: Lots of Stars, Little Purpose",
    summary: "The performers valiantly attempted to justify the existence of the show, which was impeccably choreographed and thematically jumbled.",
    content: "The inaugural World Cup halftime show was a spectacle of sensory overload. While the event featured an unprecedented line-up of global chart-toppers, the performance struggled to connect its various acts into a cohesive narrative. Critics noted that while the choreography was flawlessly executed, the sudden transition from high-stakes athletics to an elaborate pop concert felt jarring and corporate, serving little thematic purpose in the grand scheme of the tournament's final match.",
    category: "politics",
    readTime: "3 min read",
    isSecondary: true
  },

  // U.S. IMMIGRATION CRACKDOWN
  {
    id: "immig-fbi-investigate",
    title: "Federal Agents Were Told F.B.I. Would No Longer Investigate ICE Confrontations",
    summary: "Senior officials denied such a change was in the works, despite guidance shared with agents around the country in recent days.",
    content: "An internal memorandum circulated to federal law enforcement suggests a major shift in accountability procedures. According to sources, agents were instructed that FBI divisions would no longer automatically spearhead investigations into physical confrontations involving Immigration and Customs Enforcement personnel. Although leadership has publicly denied this policy revision, field offices confirm receipt of the updated guidance, raising concerns over transparency and independent oversight.",
    category: "immigration",
    readTime: "4 min read"
  },
  {
    id: "immig-chicago-prosecutor",
    title: "Failed Immigration Cases Leave Chicago Prosecutor’s Office Reeling",
    content: "A series of high-profile procedural errors has led to the dismissal of multiple major immigration cases in Chicago. The unexpected setbacks have thrown the regional prosecutor's office into a period of self-examination and intense public criticism. Legal advocates assert that the failures represent deeper systemic bottlenecks, while administrative leaders promise immediate staffing and technical overhauls.",
    category: "immigration",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDZk7XFimguVuHX-_T1amCjUDBLSOnp_M6ivET_mD8rAuXHmR9zNqiJT2BtMFbj9A5WzhIduoKN6hDNzWTwYJzQchxMTpUCVyuyc0qSE6CfbrxYa11dlnpC2GvRp5FbTUkLnUuS_qgqEMVn4xjsBM5-nJO1LJ0f0r-Z_QHWmVkl-q5C0UkILcmoSbUbkMdqr_nuOt3bt5dkXNcSZTfP6GUPrZ05_BH3M4wu73d7FvytWYxGrn9ZSgp1ew1fCf7jCQIpnTY-gd6n05n",
    caption: "A candid urban scene in Chicago with federal buildings and public gatherings representing ongoing local tensions.",
    readTime: "5 min read"
  },
  {
    id: "immig-mass-deportations",
    title: "Push for Mass Deportations",
    content: "Congressional lawmakers have introduced legislative proposals aiming to expand deportation fast-tracking. The aggressive new tactics have received polarized feedback, with proponents citing national security benefits and opponents sounding alarms over civil rights violations.",
    category: "immigration",
    readTime: "Lawmakers signal aggressive new tactics."
  },
  {
    id: "immig-shooting-guerrero",
    title: "Fatal Shooting of Johan Guerrero",
    content: "The fatal shooting of Johan Guerrero during a joint agency task force operation in Maine has triggered a formal state inquiry. Community groups have called for immediate body-camera footage release as use-of-force questions dominate local discussions.",
    category: "immigration",
    readTime: "Maine confrontation raises use-of-force questions."
  },
  {
    id: "immig-killed-truck",
    title: "Man Killed by Truck After ICE Encounter in Florida",
    content: "A tragic incident in Florida resulted in the death of a Mexican national who was struck by a commercial vehicle shortly after fleeing an immigration compliance checkpoint. Authorities are reconstructing the timeline to establish agency accountability.",
    category: "immigration",
    readTime: "Victim was visiting from Mexico."
  },

  // OPINION
  {
    id: "opinion-dionne",
    title: "Don’t Let This Useless Debate Distract You, Democrats",
    content: "The current internal debates distracting the democratic leadership represent a tactical misstep in an election year. E.J. Dionne Jr. argues that focusing on minor administrative or personal disputes diverts attention from critical legislative accomplishments and key economic reforms that resonate with working-class voters. The core challenge is simple: control the narrative or watch the opposition define it for you.",
    category: "opinion",
    byline: "E.J. DIONNE JR."
  },
  {
    id: "opinion-quinn",
    title: "It’s No Longer So Much Fun to Be MAGA in Washington",
    content: "As political winds shift and social hierarchies re-align in the nation's capital, the social capital once enjoyed by populist figures is visibly waning. Sally Quinn reports from the frontlines of Washington's political salon culture, noting how recent legislative gridlocks and shifting public opinion have turned high-profile alignments into social and professional liabilities.",
    category: "opinion",
    byline: "SALLY QUINN"
  },

  // MOVIES
  {
    id: "movie-odyssey",
    title: "‘The Odyssey’ Opens Big at the Box Office",
    summary: "Christopher Nolan’s nearly three-hour epic was No. 1 over the weekend with $124.5 million.",
    content: "Christopher Nolan's latest cinematic tour de force, 'The Odyssey,' has shattered box office expectations, pulling in $124.5 million in its opening weekend. The massive debut underscores Nolan's unique status as a director capable of drawing block-long crowds for highly intellectual, non-franchise stories. Utilizing 70mm IMAX photography and immersive sound design, the film retells Homer's epic with historical realism and dynamic emotional depth, leaving audiences and critics equally spellbound.",
    category: "movies",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAh3bPCozbNz1Kg5s_vmfbI3DTGca_lzj7y6YEeUY1KpzYb4oxtI6xvTp_gQin3wk9Bkvr5eEwyYrUi9my_hBW1tXvDlhsJzAZKvL-LW9PikPA4cgVWdxbRFFgtEmac8amuOU09umb_-vTY8xPo3Rm_XyUcz7fKn5E2u4AhhTx5CQ0oKg2sxk9zXmLblO_rOSnqI899zCc97uZV-aNaTpNv8JOtws4mH3eX56_2l3ELjXtB1n2FXYgxiNVpxdIJWbU4eDrPknDgkRke",
    caption: "A cinematic still from Christopher Nolan's 'The Odyssey' capturing a spectacular ancient Greek landscape."
  },

  // OTHER SECTIONS (WORLD, BUSINESS, HEALTH, STYLE, TRAVEL)
  {
    id: "world-eu-trade",
    title: "European Union Proposes Landmark Green Trade Policy",
    bullets: [
      "New carbon tariffs will apply to all industrial imports by 2027.",
      "Developing nations express concern over economic equity and timeline transitions.",
      "The policy positions Europe as the absolute global leader in green regulatory architecture."
    ],
    content: "In a sweeping effort to combat industrial carbon outputs, the European Union has unveiled its final proposal for comprehensive green tariffs. The policy mandates that any imported steel, cement, or chemical products must match strict EU environmental standards or face significant duties upon entry. Trade partners have reacted with a mix of cooperation and legal warnings, setting up a complex round of negotiations in Brussels.",
    category: "world",
    isMainLead: true,
    isLive: false,
    date: "July 19, 2026"
  },
  {
    id: "world-asia-semiconductor",
    title: "East Asian Tech Hubs Announce Trillion-Dollar Semiconductor Corridor",
    summary: "A joint alliance aims to stabilize supply chains and boost AI chip printing capacities.",
    content: "Tech ministries across Japan, South Korea, and Taiwan have reached a historic agreement to co-fund an advanced semiconductor fabrication corridor. The massive investment seeks to insulate critical hardware supply chains from regional geopolitical risks while accelerating the domestic production of next-generation 2nm artificial intelligence accelerators.",
    category: "world",
    isHero: true,
    byline: "WORLD DESK"
  },
  {
    id: "business-fed-rates",
    title: "Federal Reserve Signals Rate Cuts in Next Quarter",
    bullets: [
      "Inflation benchmarks have finally settled into the 2% target zone.",
      "Commercial banks anticipate immediate relief in corporate debt restructuring.",
      "Housing market indicators show instant surge in refinancing applications."
    ],
    content: "Following consecutive quarters of stable labor indicators and cooling consumer demand, the Chairman of the Federal Reserve suggested that monetary easing is finally on the horizon. The policy shift marks a highly anticipated pivot from a multi-year hawkish stance, immediately igniting stock markets and bringing relief to small and mid-sized businesses heavily exposed to high-interest commercial credit lines.",
    category: "business",
    isMainLead: true,
    isLive: false,
    date: "July 19, 2026"
  },
  {
    id: "business-retail-sales",
    title: "E-Commerce Logistics Face Bottlenecks as Demand Climbs",
    summary: "A sudden rise in online consumer spending has caught national postal and transport carriers off guard.",
    content: "Supply chain managers are scrambling to handle a double-digit percentage increase in regional package deliveries. Heavy automation in sorting centers has failed to fully compensate for a structural shortage of long-haul drivers, prompting predictions of cargo delays and premium delivery surcharges as shipping season approaches.",
    category: "business",
    isHero: true,
    byline: "BUSINESS DESK"
  },
  {
    id: "health-epigenetics",
    title: "Scientists Map Cellular Memory of Dietary Choices",
    bullets: [
      "New study reveals how diet influences cellular epigenetics across generations.",
      "Reversible genetic tags identify opportunities for chronic illness prevention.",
      "Nutritional science shifts toward highly personalized, DNA-tailored regimens."
    ],
    content: "A groundbreaking genomic analysis published in Nature Medicine has revealed the molecular mechanisms through which long-term eating habits modify genetic expression without altering the core DNA sequence. The research highlights specific methyl markers that remain active across generations, paving the way for advanced gene-therapeutic dietary interventions to treat hereditary cardiovascular conditions.",
    category: "health",
    isMainLead: true,
    isLive: false,
    date: "July 19, 2026"
  },
  {
    id: "health-longevity-study",
    title: "The Silent Danger of Microplastics in Daily Health",
    summary: "A comprehensive clinical trial identifies clear links between systemic microplastic accumulation and metabolic strain.",
    content: "Researchers evaluating biopsy samples have detected foreign polymer trace counts in over 85% of study participants. The finding is fueling a renewed medical debate over modern food packaging standards, with physicians urging immediate regulatory interventions to limit dietary exposure to microplastics.",
    category: "health",
    isHero: true,
    byline: "HEALTH WATCH"
  },
  {
    id: "style-brutalism",
    title: "Brutalist Architecture Reclaims the High-Fashion Capital",
    bullets: [
      "Stark concrete facades and heavy raw materials dominate summer collection runways.",
      "Interior design trends reject pastels in favor of industrial slate and iron accents.",
      "Architects celebrate the cultural shift from decorative excess to functional honesty."
    ],
    content: "The aesthetic consensus has officially turned. Leading fashion designers and architectural studios have co-launched a series of exhibitions that highlight the unadorned beauty of raw concrete. This return to mid-century brutalism represents a visual protest against the smooth, sanitized surfaces of the digital smartphone era, prioritizing physical weight, tactile friction, and structural honesty.",
    category: "style",
    isMainLead: true,
    isLive: false,
    date: "July 19, 2026"
  },
  {
    id: "style-monochrome",
    title: "The Editorial Silhouette: Why Monochrome is the Ultimate Uniform",
    summary: "As trends accelerate at dizzying rates, high-end stylists are advising a return to permanent, stark contrast.",
    content: "The fast-fashion cycle has led to a major counter-revolution in wardrobe management. Minimalists are advocating for standard monochrome uniforms—strictly black, white, and off-white. This aesthetic self-discipline reduces decision fatigue and projects an enduring sense of intellectual poise and professional seriousness in a world cluttered with visual noise.",
    category: "style",
    isHero: true,
    byline: "STYLE DESK"
  },
  {
    id: "travel-greenland",
    title: "The Quiet Luxury of the High Arctic",
    bullets: [
      "Ultra-private expedition cruises through Greenland's remote fjords report record booking counts.",
      "Off-grid acoustic sanctuaries draw travelers seeking absolute silence over standard resort comforts.",
      "Local communities design sustainable tourism quotas to preserve fragile glacier ecologies."
    ],
    content: "As standard high-end tourist destinations grapple with extreme weather and crowding, wealthy adventurers are looking to the absolute edges of the globe. Greenland's deep, quiet glacial networks offer an unparalleled sensory detox. Here, luxury is defined not by butler service or golden fixtures, but by the pristine clarity of the air, the deep rumble of calving icebergs, and the rare gift of complete, undisturbed natural silence.",
    category: "travel",
    isMainLead: true,
    isLive: false,
    date: "July 19, 2026"
  },
  {
    id: "travel-tokyo-slow",
    title: "Slow Travel: Mapping Japan's Forgotten Rural Railway Lines",
    summary: "A new generation of slow travelers is bypassing high-speed bullet trains for historic wood-paneled local locomotives.",
    content: "Instead of rushing between megacities in minutes, passengers are choosing single-car trains that wind through the misty, terraced hills of rural Ishikawa and Gifu. These slow routes encourage multi-day exploration, providing a lifeline to aging agricultural villages and re-connecting travelers with the traditional seasons of Japan.",
    category: "travel",
    isHero: true,
    byline: "JOURNEY DESK"
  }
];

export const popularArticles = [
  { id: "pop-1", title: "‘Blue MAGA’ Has Entered the Chat" },
  { id: "pop-2", title: "Is This What a Post-Literate Era Looks Like?" },
  { id: "pop-3", title: "Can Decentralized Social Networks Survive Corporate Acquisition?" },
  { id: "pop-4", title: "Why the 10,000-Steps Rule Was a Secret Marketing Plot" }
];
