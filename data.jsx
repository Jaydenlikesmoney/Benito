// Benito — content for the 9 prompts. Museum-exhibit voice, medium length.
// Updated with detailed source content. Team bylines per source.

const DISTRICTS = [
  {
    id: "origins",
    n: "01",
    kicker: "Origins",
    title: "A city born as a <em>critical utopia</em>",
    byline: "Curated by Anita · Formation & early factors",
    pinX: 420, pinY: 360,
    sections: [
      { h: "An ideology, not a perfect place", p: "Drawing on utopian theory (Ganjavie, Sardar), Benito is not imagined as a flawless city but as a response to the failures of existing urban systems — a <em>critical utopia</em>, not a fixed ideal. It is a corrective, kept honest by the conflicts it preserves rather than the harmonies it promises." },
      { h: "Historical roots", p: "The story begins with the Inca civilization, which settled in the Andes around 1400, isolated along volcanic slopes bordered by hills. The Spanish founded the colonial settlement in 1534 atop the ruins of an Inca city, making the site a cradle of Pre-Columbian cultures and a key witness to Spanish colonization. Both layers remain visible in the modern city." },
      { h: "Why this city, now", p: "<em>Environmental</em>: a need to protect biodiversity and adapt to ecological limits. <em>Social</em>: dissatisfaction with inequality, alienation, and fragmented communities. <em>Political</em>: a shift toward egalitarian and participatory governance. <em>Technological</em>: selective use of technology to support sustainability without dominating daily life." },
      { h: "From globalizing authority to diffused power", p: "The original society revolved around what Jill Grant calls a <em>globalizing authority</em> — ruling interests expanding power to benefit corporate entities or elites in regional capitals, exploiting resources for the ruler. The Incas \"globalized\" through expansion, integration, and territorial control. Benito's re-founding inverts this: power is diffused, resources are stewarded, and the city's reach is moral rather than territorial." },
    ],
  },
  {
    id: "form",
    n: "02",
    kicker: "Historic Urban Form",
    title: "An <em>illegible</em> grid, on purpose",
    byline: "Curated by Anita · Spatial pattern",
    pinX: 540, pinY: 440,
    sections: [
      { h: "The planner's eye", p: "Spanish colonizers adapted their artistic sensibility to a complex topographical environment — the equivalent role today is held by the government. Urban form was used to expand and hold a large empire across territory, not just to govern one local city. Inca settlements developed around the unique Andes landscape, building <em>around</em> nature rather than over it. Machu Picchu is the famous case: stairs cut into the mountain, houses stepping with the slope. Some Inca capitals such as Cuzco followed a rough grid used across the empire to consolidate control." },
      { h: "Benito's form today", p: "Benito follows a rough grid, adapting to the valley's uneven spaces, sharing this structure and ideology with its Inca inheritance. The logic limits control without eliminating structure. The early spatial form is irregular, organic, and topography-driven, rather than based on a rigid grid." },
      { h: "Why this form emerged", p: "<em>Environmental constraints</em>: the Andean landscape, mirroring earlier Indigenous settlement patterns. <em>Cultural values</em>: a rejection of colonial grid planning, which (Anthony King) imposed systems of power, hierarchy, and control onto colonized territories. <em>Political intentions</em>: following James Scott, the city avoids highly legible, uniform planning because such forms enable centralized control and surveillance. The irregular form enables local autonomy and resists top-down domination. <em>Functional compromise</em>: largely organic, but still incorporating limited structured elements — plazas, transport corridors, shared infrastructure — to ensure coordination and accessibility." },
      { h: "What the form expresses", p: "Egalitarian values (no rigid zoning that separates classes); environmental priorities (building with the landscape); cultural hybridity (blending Indigenous and colonial elements); anti-authoritarian planning (resisting overly legible grids)." },
      { h: "Monuments, reinterpreted", p: "Old colonial monuments remain, blended with newer cultural forms. Civic buildings signal who the city belongs to: historic centers stay monumental, while plazas, museums, and cultural houses incorporate indigenous elements to show the city belongs to everyone — using architecture as a symbol of shared identity rather than colonial hierarchy. (Roskam's work on Shanghai's foreign-community civic spaces is the comparator: a cross-cultural civic diplomacy between Spain and Ecuador, envisioned for the future city.)" },
    ],
  },
  {
    id: "resources",
    n: "03",
    kicker: "Resources & Development",
    title: "From <em>extraction</em> to <em>experience</em>",
    byline: "Curated by Jack · Resources over time",
    pinX: 700, pinY: 380,
    sections: [
      { h: "What the city has", p: "From the beginning, the land itself was Benito's most fundamental resource. The Incas built their settlements by working with the uneven Andes landscape, not against it, so the geography shaped how the city grew. Under colonial rule and later technocratic models, raw materials and — above all — oil became the dominant resources. These were extracted and exported, generating enormous wealth but also polluting the environment." },
      { h: "What it has become", p: "In our project's vision, Benito's key resources are different. The city no longer depends on extraction. Its main resources are now its protected natural environment and its cultural heritage. The natural base includes Mitad del Mundo, historic churches, El Panecillo, volcanoes, lakes, the Amazon rainforest, nearby beaches, and the Galápagos Islands — a connected tourism chain. The cultural resource is Benito's blended identity: indigenous and Spanish roots woven together, expressed in monuments, civic buildings, plazas, museums, and cultural houses that carry indigenous symbols so the city belongs to everyone." },
      { h: "How it evolved", p: "Benito grew organically from the start. The Incas laid a foundation that followed the land, and the pattern persisted: the city never developed through grand top-down redesigns, which would have required central authority, heavy borrowing, and displacement. Streets, lanes, and passages intersect at varying angles in an irregular, layered, locally legible pattern. Housing remained mostly evenly sized, built of rocks and bricks, with public spaces near the centre. Colonial rule and imported technocratic models later reoriented the city toward extraction; oil dominated for a period, twisting growth. The current Benito has turned away from that history." },
      { h: "Use, control, distribution — all changed", p: "<em>Use</em> shifted from extraction to preservation: under colonialism and technocracy, raw materials and oil were pulled out of the land for outside powers and a small local elite; today resources are <em>experienced and appreciated</em>, not consumed. <em>Control</em> diffused: extractive decisions had been made by colonizers, then by a powerful state, often by external interests; now the state prioritizes conservation, and the irregular street pattern keeps power close to neighborhoods, encouraging local solidarity and preventing displacement. <em>Distribution</em> spread out: oil profits had pooled at the top while pollution spread broadly; ecotourism revenue now circulates widely. The city grows richer not by extracting more, but by ensuring the wealth generated by its natural and cultural resources reaches across the community." },
    ],
    stats: [
      { n: "0 bbl", l: "Oil extracted under current model" },
      { n: "100%", l: "Local-stakeholder majority ownership" },
      { n: "Ayni", l: "The principle of reciprocity" },
    ],
  },
  {
    id: "power",
    n: "04",
    kicker: "Governance & Power",
    title: "Power, <em>diffused on purpose</em>",
    byline: "Curated by Anita · Governance & decision-making",
    pinX: 510, pinY: 280,
    sections: [
      { h: "Foundational philosophy", p: "Benito is grounded in an egalitarian philosophy: all humans are equal in fundamental worth and in the benefits they derive from society — rights, status, opportunities. The city therefore has a <em>diffusing authority</em>, enabling citizens to participate in and enjoy the benefits of society widely (Grant). A grid system accommodates community members and secures their consent to order." },
      { h: "How early government emerged", p: "A cooperative theory of the state: government was invented to coordinate certain tasks between groups — a social contract where people trade authority for public benefits. This view emphasizes humanity's cooperative nature, distinct from competitive animal behavior, as the basis for cities. The city is therefore studied here as a <em>cooperative</em> development." },
      { h: "Old Benito vs. Future Benito", p: "Old Benito ruled by a combination of socialism and capitalism, demonstrated through public hospitals, schools, and the conservation of environmental resources and habitats. The future city leans further toward socialist ideals, developing into an egalitarian model. Citizens participate widely; a grid accommodates the population and secures consent. (Counter-example: Haussmann's Paris — a \"readable\" city that caused class segregation and displacement, leading to revolts; alternatively, the new street system enabled authorities to suppress rebellions effectively, per Scott.) A society with equal benefits avoids such uprisings; a \"messy\" layout also strengthens neighborhood ties, drawing population and state closer." },
      { h: "The structure of power", p: "Power is distributed rather than centralized, combining: <strong>local citizen assemblies</strong> for neighborhood-level decisions; <strong>municipal coordination bodies</strong> for infrastructure and large-scale planning; <strong>technical experts</strong> in advisory, not dominant, roles." },
    ],
  },
  {
    id: "design",
    n: "05",
    kicker: "Design & Built Environment",
    title: "The city that <em>grew along the mountain</em>",
    byline: "Curated by Jason · Physical design & architecture",
    pinX: 640, pinY: 520,
    sections: [
      { h: "Streets, housing, and the everyday surface", p: "The city's physical design embraces an irregular, layered grid of streets and passages that mimics organic growth, rejecting unified abstract forms. Housing is uniform, built of older rock and brick. Public spaces and services cluster in the historic centre, while green spaces — volcanoes, lakes, the Andean Cloud Forest — form an ecotourism chain." },
      { h: "Movement", p: "Due to Andean elevation changes, <em>cable cars</em> provide vertical transport with minimal ecological disruption, connecting downtown, hillside communities, and scenic lookouts. The MTR serves local residents' commutes." },
      { h: "Monumental architecture", p: "Monumental architecture includes colonial churches, El Panecillo, and Mitad del Mundo. These landmarks are preserved but redesigned with indigenous elements in civic buildings and plazas, symbolizing an inclusive, decolonized city rather than colonial hierarchy." },
      { h: "What the design choices express", p: "<em>Socially</em>, they prioritize community warmth and egalitarianism. <em>Politically</em>, the irregular layout resists external control, strengthens local sovereignty, and diffuses authority. <em>Economically</em>, ecotourism replaces resource extraction (e.g., oil), generating revenue through tourism and high-end services despite risks of instability and inflation. <em>Environmentally</em>, the city protects habitats and develops organically with Andean terrain, rejecting past export-led degradation while honoring both indigenous and Spanish heritage." },
    ],
  },
  {
    id: "economy",
    n: "06",
    kicker: "Economic Engine",
    title: "Prosperity that <em>stays in the valley</em>",
    byline: "Curated by Rita · Economy & wealth distribution",
    pinX: 780, pinY: 500,
    sections: [
      { h: "Ecotourism at the heart of prosperity", p: "Future Benito emphasizes ecotourism as its economic backbone, capitalizing on unique natural and cultural assets — the Galápagos Islands, Andean diversity, and colonial architecture. These features create a sustainable, high-value niche that minimizes extractive industries (Lecture 8 on reconciling natural heritage with prosperity). Transportation and hospitality follow eco-friendly innovations: electric buses for interconnections, green-certified hotels, and a network of sustainable local guides." },
      { h: "Localized wealth generation", p: "Benito's economy rejects globalized wealth concentration in favor of cooperative models, mirroring Robert Owen's New Lanark (Lecture 8). Businesses are majority-owned by local stakeholders so profits stay within the community. Tourism revenue is redistributed socially, investing in free public services such as education, healthcare, and environmental conservation." },
      { h: "For the collective, not elites", p: "Unlike cities driven by private corporate interests (e.g., Hudson Yards in NYC, Lecture 11), Benito prioritizes collective wealth-sharing through taxes on ecotourism and local businesses. <em>Participatory budgeting</em> allows citizens to vote on where revenues are allocated, echoing participatory governance from Curitiba, Brazil (Lecture 9, p. 36)." },
      { h: "Equitable systems grounded in values", p: "Redistribution sits inside egalitarian principles — every resident, regardless of class, benefits from equal access to public services. The city values community welfare over individual accumulation, philosophically and practically justifying its distribution system." },
      { h: "Justification: Ayni", p: "This collective-focused approach ties to the cultural ethos of indigenous Andean communities, where collectivism and reciprocity — the principle of <em>Ayni</em> — hold historical and ethical significance. By honoring these traditions, Benito distinguishes itself from homogenized, capitalist cities that prioritize deregulated profit-making over shared growth." },
    ],
    stats: [
      { n: "Ayni", l: "Reciprocity as economic principle" },
      { n: "Local", l: "Majority ownership of businesses" },
      { n: "Vote", l: "Participatory budget, every quarter" },
    ],
  },
  {
    id: "crisis",
    n: "07",
    kicker: "Crisis & Transformation",
    title: "Two wounds that <em>reshaped</em> the city",
    byline: "Curated by Jayden · Earthquake & Indigenous Unrest",
    pinX: 380, pinY: 520,
    isCrisis: true,
    sections: [
      { h: "Distant past — The Great Andean Earthquake, 1868", p: "The earthquake devastated colonial Benito, collapsing the rigid Spanish grid, churches, and stone-and-mortar housing built atop unstable volcanic terrain. The disaster exposed the fragility of imposed European urban forms in an Andean landscape." },
      { h: "What changed after 1868", p: "Reconstruction abandoned the colonial obsession with geometric order and adopted an irregular, layered street pattern that followed the contours of hills, valleys, and seismic fault lines (echoing the organic urbanism critiqued in Lecture 11 against Haussmann-style imposition). Housing shifted toward low-rise, reinforced rock-and-brick units designed for seismic resilience, while monumental colonial structures were preserved selectively rather than rebuilt to dominate. Politically, the earthquake weakened centralized colonial authority and empowered local barrio councils to coordinate rebuilding — planting the seeds of the decentralized, neighborhood-based governance that defines Benito today. Economically, dependence on extractive colonial industries declined as communities reinvested in local craftsmanship and Andean agricultural traditions, foreshadowing the cooperative model later formalized in Section 6." },
      { h: "Recent past — The Indigenous Unrest, 2042", p: "As global ecotourism revenues surged, tensions emerged between municipal elites who sought to commodify indigenous heritage and Andean communities who felt their culture was being staged for outsiders rather than lived. The unrest — sustained protests, blockades of cable-car lines, and the symbolic reclamation of Mitad del Mundo — forced a structural reckoning." },
      { h: "What changed after 2042", p: "Governance was restructured to guarantee indigenous representation on every neighborhood council and to require participatory budgeting (Lecture 9, Curitiba) for any tourism-related development. The city's design was further transformed: civic plazas were redesigned with indigenous cosmological elements, signage became trilingual (Kichwa, Spanish, English), and previously marginalized hillside communities were integrated into the cable-car network as full nodes rather than scenic backdrops. Economically, the unrest accelerated the shift from elite-controlled tourism toward community-owned cooperatives, with profits legally bound to circulate locally — institutionalizing the principle of <em>Ayni</em> introduced in Section 6. Socially, the crisis reframed Benito's identity from a \"post-colonial\" city to a <em>decolonized, plural</em> city, where indigenous sovereignty is not a heritage performance but an active governing force." },
      { h: "Synthesis", p: "Both crises pushed Benito away from imposed, hierarchical, externally driven models — colonial geometry in 1868, extractive globalized tourism in 2042 — and toward organic form, decentralized governance, cooperative economy, and pluralist identity. In Benito's history, crisis consistently functions not as rupture but as a <em>corrective force</em>, returning the city to its Andean, communal foundations." },
    ],
  },
  {
    id: "resilience",
    n: "08",
    kicker: "Sustainability & Resilience",
    title: "Staying alive is a <em>practice</em>",
    byline: "Curated by Rita · Sustainability & resilience",
    pinX: 860, pinY: 360,
    sections: [
      { h: "What the words mean here", p: "<em>Environmental sustainability</em>: protecting fragile ecosystems like Andean glaciers, rainforests, and the Galápagos Islands. Development works with nature — terraced farming on steep terrain, inspired by Incan agricultural systems, preserves biodiversity while supporting food security. <em>Social resilience</em>: a socially cohesive city resists external pressures like economic shocks and social unrest (lessons from Haussmann's Paris, Lecture 11). Benito fosters cooperative neighborhood governance to strengthen local solidarity, opposing hierarchical colonial legacies. <em>Economic viability</em>: by reducing dependence on volatile industries (e.g., oil exports) and tying its economy to natural and cultural assets, Benito builds resilience against global market shocks." },
      { h: "Governance and design that hold up", p: "<em>Environmentally focused planning</em>: Benito avoids Haussmann-style destruction (Lecture 11), opting for gradual, adaptive urban growth. Natural features — volcanic slopes, rivers — shape the city's structure instead of force-fitted grids. Green infrastructure delivers social benefits: rooftop gardens reduce heat islands in dense neighborhoods, modeled on innovations from Singapore and the Living Seawalls in Australia (Lecture 9). <em>Decentralized governance</em>: autonomous neighborhood councils prioritize collective planning, ensuring local voices drive solutions and preventing elitist dominance. Participation builds social trust and improves disaster responsiveness — a quality proven during Andean earthquakes." },
      { h: "Tying the economy to what must be preserved", p: "Ecotourism income is tied to maintaining natural beauty and cultural vibrancy, incentivizing conservation and sociocultural resilience. A transparently managed tourism tax funds ecological restoration and public amenities such as parks, mirroring Curitiba's innovative urban systems." },
      { h: "Risks and mitigation", p: "<em>Tourist overload</em>: without strict caps, tourism could lead to over-development. Mitigation includes seasonally staggered tourism quotas and visitor restrictions for environmentally sensitive zones. <em>Climate pressures</em>: rising temperatures and glacial melting require climate defenses — water-conservation systems integrated into urban designs, modeled after adaptive cities like Copenhagen and Curitiba (Lecture 9)." },
    ],
  },
  {
    id: "memory",
    n: "09",
    kicker: "Memory & Identity",
    title: "A city that <em>remembers selectively</em>",
    byline: "Curated by Jason · Memory, heritage & identity",
    pinX: 300, pinY: 440,
    sections: [
      { h: "What is cherished", p: "The city selectively and critically cherishes its blended indigenous and Spanish roots, valuing the organic layering of its mountainous form while rejecting colonial and technocratic models of hierarchy and control." },
      { h: "What is memorialized", p: "Historical memory centers on the <em>Battle of Chincha (2022)</em>, a decisive victory for South American rebels. The city remembers its past through a dual lens: acknowledging colonial violence and extraction while emphasizing indigenous resistance, cooperation, and cultural synthesis. The irregular, illegible street layout itself serves as a living memory of resistance against external control. Colonial monuments are not demolished but redesigned — adding indigenous elements to civic buildings, plazas, and museums — to show that the city belongs to everyone, not a colonial hierarchy." },
      { h: "What is commemorated, what is downplayed", p: "Commemorated figures and places include indigenous civilizations (e.g., the Incas) and colonial structures kept as physical reminders, but stripped of their oppressive meanings. Everyday life and interpersonal connections are valued over abstract state narratives. Erased or downplayed are the hierarchical, exploitative aspects of colonial rule, top-down planning (Haussmann's Paris), specific colonial conquerors, and the extractive economy of oil and mining — replaced by ecotourism." },
      { h: "What memory produces", p: "This shaping of memory builds a decolonized, egalitarian society with diffused power and local solidarity. The city's identity is hybrid, cooperative, and autonomous; the irregular urban form becomes a source of pride and political safety. Conflicts arise between ecotourism and oil revenues, tourism versus authenticity, and memory politics (blending vs. removing colonial monuments). Aspirations include a utopian, decolonized future, environmental stewardship of volcanoes and rainforests, social warmth over cold grids, and political autonomy through illegibility to resist outside elites." },
    ],
  },
];

// Timeline eras — re-anchored to the new historical content.
const ERAS = [
  { id: "inca",       year: "c.1400",      label: "Inca",       era: "Indigenous", note: "Andean settlement along volcanic slopes; building with the mountain." },
  { id: "colonial",   year: "1534",        label: "Colonial",   era: "Spanish founding", note: "Spanish founded atop the Inca city. Grid imposed; hierarchy installed." },
  { id: "earthquake", year: "1868",        label: "Earthquake", era: "Rupture",    note: "The Great Andean Earthquake. Colonial grid collapses; barrio councils rise." },
  { id: "extract",    year: "1900—2000",   label: "Extractive", era: "Oil era",    note: "Raw materials and oil dominate. Wealth pools at the top; pollution spreads." },
  { id: "pivot",      year: "2000—2040",   label: "Pivot",      era: "Pre-Benito", note: "Technocratic model fails. Conservation and Andean traditions reassert." },
  { id: "unrest",     year: "2042",        label: "Unrest",     era: "Decolonized",note: "Indigenous Unrest. Trilingual signage, ayllu nodes, Ayni in law." },
  { id: "present",    year: "2100",        label: "Present",    era: "Critical Utopia", note: "The city as it stands today. Cable cars, ayni, illegibility." },
];

// View modes
const VIEWS = [
  { id: "colonial", label: "Colonial" },
  { id: "present",  label: "Present" },
  { id: "utopian",  label: "Utopian" },
];

Object.assign(window, { DISTRICTS, ERAS, VIEWS });
