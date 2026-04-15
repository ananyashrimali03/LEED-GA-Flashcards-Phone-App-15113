export type Flashcard = {
  id: number;
  question: string;
  answer: string;
};

// Source: LEED GA Question Bank 2025 (LEED v4 BD+C) — parsed from course PDF
export const questions: Flashcard[] = [
  {
    id: 1,
    question: "What is one way LEED encourages the purchase and use of low emitting and/or fuel- efficient vehicles?\n\nA) Locating the project in a densely developed neighbourhood\nB) Providing discounted parking to the owners of low emitting and fuel-efficient vehicles\nC) Setting up a carpool notification system\nD) None of these",
    answer: "Providing discounted parking passes to the owners of low-emitting and fuel-efficient\nvehicles may encourage their purchase by offsetting any parking costs.",
  },
  {
    id: 2,
    question: "Which of the following project sites could potentially contribute to LT Credit Surrounding Density & Diverse Uses? (Choose 2)\n\nA) A site with pedestrian access between basic services\nB) A site near mass transit\nC) A site near public parking\nD) A site near a restaurant",
    answer: "A site with pedestrian access between basic services and a site near a restaurant.\nThis credit rewards a project location that is surrounded by existing built density and within\nwalking distance of a variety of services (“uses”).",
  },
  {
    id: 3,
    question: "Which of the following must be true for a brownfield site to be developed?\n\nA) The site must be located in an urban area\nB) The site must be located along existing roads\nC) The site must be located in a suburban area\nD) The site must be remediated",
    answer: "The site must be remediated. Brownfields are previously used land that may be\ncontaminated with hazardous waste or pollution. The land can be reused once any hazardous\nsubstances or contaminants are remediated.",
  },
  {
    id: 4,
    question: "What is not an example of smart growth?\n\nA) Retail, office, and residential town houses on the site of a former gas station\nB) A residential development on a previously developed site located near shops and schools\nC) Development of a site that is far from existing infrastructure\nD) Neighbourhood design that has offices and shops within walking distance to public transportation",
    answer: "Development of a site that is far from existing infrastructure. Smart growth is\ndeveloping in areas near transportation, housing, and other existing developments in order to\nleave open spaces and farmland free from development.",
  },
  {
    id: 5,
    question: "A project team is in the process of selecting a site for new office space. What should the project team consider if they are attempting to earn a LT Credit?\n\nA) Increasing the size of the building footprint to decrease the building density\nB) Increasing the parking capacity for the purposes of reducing open space\nC) Locating the project near basic services to provide community connectivity\nD) Using native plants in the landscape to reduce outdoor water use",
    answer: "Locating the project near basic services to provide community connectivity helps to\nearn a project credit for Surrounding Density and Diverse Uses.",
  },
  {
    id: 6,
    question: "Which of the following sites should a project not build on to earn a LT Credit?\n\nA) A contaminated site which has unremediated toxins present\nB) 5-acre parking lot between existing buildings in an urban area\nC) A man-made pond built on land that was previously a shopping mall\nD) Seven acres of farmland ploughed to grow a crop",
    answer: "Seven acres of farmland ploughed to grow a crop is undeveloped and in a natural\nstate or has been used for agriculture. LT Credit Sensitive Land Protection encourages projects\nto avoid the development of environmentally sensitive lands and reduce the environmental\nimpact from the location of a building on a site.",
  },
  {
    id: 7,
    question: "Which of the following is a strategy a team could use to reduce the number of single passenger vehicles travelling to the site?\n\nA) Provide preferred parking for fuel efficient or alternative fuel vehicles\nB) Locate the site near mass transit\nC) Design the project to have a higher building density\nD) None of these",
    answer: "Locate the site near mass transit to give everyone the opportunity to use the mass\ntransit versus driving to work.",
  },
  {
    id: 8,
    question: "What would qualify as preferred parking for LEED?\n\nA) Bicycle parking\nB) Delivery truck parking\nC) Visitors drop off areas\nD) Providing discounted parking passes for low emitting and fuel-efficient vehicles",
    answer: "Preferred parking spaces are for particular users and are parking spaces that are\nclosest to the main entrance of a project. They do not include handicapped parking. For LEED,\nother forms of preferred parking include discounted parking passes, designated covered\nspaces, and guaranteed passes in a lottery system. Preferred parking is a strategy by LEED to\nreduce the pollution from automobiles. Preferred parking is reserved for carpools, vanpools,\nand occupants who drive low emitting and fuel efficient vehicles. Each of these drivers help\nreduce automobile use and/or emissions. LEED allows providing discounted parking passes to\nowners of low emitting and fuel efficient vehicles. The discounted passes may help to\nencourage the purchase of these vehicles that are better for the environment.",
  },
  {
    id: 9,
    question: "What generally defines the LEED Project Boundary?\n\nA) Site boundary\nB) Building footprint\nC) Building footprint and hardscapes\nD) Area of disturbance and all surrounding roadways",
    answer: "Generally, the LEED Project Boundary is the same as that of the site boundary. For\nmulti-building projects the team may determine the project boundary by the portion the\ndevelopment covers.",
  },
  {
    id: 10,
    question: "A project team has selected a previously developed lot in an urban area to build a new condominium. If the project site is near a public library what would this help with?\n\nA) Reducing the heat island effect\nB) Preserving any historical surroundings\nC) Diverse Uses\nD) Meeting local zoning requirements",
    answer: "A public library is a basic service. Diverse Uses is the quantity of connection between\na site and the surrounding community. It is measured by pedestrian access to housing basic\nservices such as restaurants, post offices, hospitals, libraries, etc.",
  },
  {
    id: 11,
    question: "For a mixed-use project pursuing LT Credit Bicycle Facilities, short-term bicycle storage must be within:\n\nA) within one hundred feet (30 meters) walking distance of any main entrance\nB) within one hundred feet (30 meters) walking distance of any functional entry\nC) within two hundred feet (60 meters) walking distance of any functional entry\nD) within two hundred feet (60 meters) walking distance of any main entrance",
    answer: "This requirement is for LT Credit Bicycle Facilities. There are three cases. Case 1 is\nfor commercial or institutional projects, Case 2 is for residential projects, and Case 3 is for\nmixed use projects.\nCase 1\n• Short-term bicycle storage - 2.5% of all peak visitors (Min. 4)\n• Long-term bicycle storage - 5% of all regular building occupants (Min. 4+4)\n• One on-site shower with changing facility - first one hundred regular building occupants + one\nadditional for every one hundred and fifty regular occupants thereafter\nCase 2\n• Short-term bicycle storage - 2.5% of all peak visitors (Min. 4)\n• Long-term bicycle storage - 30% of all regular building occupants (Min. 1)\nCase 3\nFor mixed use projects project should meet the Case 1 and Case 2 storage requirements for the\nnonresidential and residential portions of the project, respectively.\nNow for All Projects:\n• Short-term bicycle storage must be within one hundred feet (30 meters) walking distance of\nany main entrance.\n• Long-term bicycle storage must be within one hundred feet (30 meters) walking distance of\nany functional entry.",
  },
  {
    id: 12,
    question: "If the project cannot meet the 5% designated parking requirement, what else can the project team do to comply with LT Credit Green Vehicles requirement?\n\nA) The team should provide 20% parking discount for green vehicles\nB) The team should provide 10% parking discount for green vehicles\nC) The team should provide free parking for green vehicles\nD) The project will not be eligible for the credit",
    answer: "The requirements for the credit are:\nDesignate 5% of parking spaces for preferred parking for green vehicles, or provide 20% parking\ndiscount for green vehicles.\nAnd:\nOption 1. Provide Electric Vehicle Charging\nOption 2. Provide liquid, gas, or battery facilities\nIf the project cannot meet the 5% designated parking requirement, the team can provide 20%\nparking discount for green vehicles instead.",
  },
  {
    id: 13,
    question: "Which of the following are examples of infill development? (Choose 2)\n\nA) A store built between two existing urban buildings\nB) A design that increases the number of units of residential space per acre\nC) Development of a brownfield site\nD) An office project on a previously developed site in a city centre",
    answer: "A store built between two existing urban buildings. This example is a type of infill\nproject. An office project on a previously developed site in a city centre, this example is also a\ntype of infill project.",
  },
  {
    id: 14,
    question: "What % of U.S Greenhouse gas emissions came from transportation in 2010?\n\nA) 20%\nB) 27%\nC) 38%\nD) 40%",
    answer: "27% of the U.S. greenhouse gas emissions came from transportation in 2010.",
  },
  {
    id: 15,
    question: "Which of the following would help a project to earn LT Credit Green Vehicles? (Choose 2)\n\nA) Designate 5% of parking spaces for preferred parking for green vehicles\nB) Designate 20% of parking spaces for preferred parking for green vehicles\nC) Provide 10% parking discount for green vehicles\nD) Provide Electric Vehicle Charging\nE) Reduce Parking capacity",
    answer: "The project should designate 5% of parking spaces for preferred parking for green\nvehicles or provide 20% parking discount for green vehicles.\nAdditionally:\nOption 1. Provide Electric Vehicle Charging\nOption 2. Provide liquid, gas, or battery facilities",
  },
  {
    id: 16,
    question: "A project is 50% residential. In order to qualify for LT Credit Bicycling Facilities, which of the following should be true? (Choose 3)\n\nA) A bicycle network that connects at least ten diverse uses\nB) A bicycle network that connects at least five diverse uses\nC) A bicycle network that connects a school or employment centre\nD) All destinations must be within five-mile bicycling distance of the project boundary\nE) All destinations must be within three-mile bicycling distance of the project boundary",
    answer: "Projects are required to design or locate the project such that a functional entry or\nbicycle storage is within a two-hundred-yard (180 meter) walking distance or bicycling distance\nfrom a bicycle network that connects to at least one of the following:\n• At least ten diverse uses\n• A school or employment centre, if the project total floor area is 50% or more residential\n• A bus rapid transit stop, light or heavy rail station, commuter rail station, or ferry\nterminal.\nNote that all destinations must be within a three-mile (4800 meter) bicycling distance of the\nproject boundary. Planned bicycle trails or lanes may be counted if they are fully funded by the\ndate of the certificate of occupancy and are scheduled for completion within one year of that\ndate.",
  },
  {
    id: 17,
    question: "For a commercial project pursuing LT Credit Bicycle Facilities, there should be a minimum of how many spots for short-term bicycle storage?\n\nA) 2\nB) 4\nC) 8\nD) 1",
    answer: "This requirement is for LT Credit Bicycle Facilities. There are three cases. Case 1 is\nfor commercial or institutional projects, case 2 is for residential project,s and case 3 is for\nmixed use projects.\nCase 1\n• Short-term bicycle storage -  2.5% of all peak visitors (Min. 4)\n• Long-term bicycle storage - 5% of all regular building occupants (Min. 4+4)\n• One onsite shower with changing facility  -  first one hundred regular building occupants\n+ one additional for every one hundred and fifty regular occupants thereafter\nCase 2\n• Short-term bicycle storage -  2.5% of all peak visitors (Min. 4)\n• Long-term bicycle storage - 30% of all regular building occupants (Min. 1)\nNote that there is no on-site shower requirement for residential projects.\nCase 3 (Mixed Use)\n• For mixed use projects project should meet the Case 1 and Case 2 storage requirements\nfor the nonresidential and residential portions of the project, respectively.\nNow for All Projects:\n• Short-term bicycle storage must be within one hundred feet (30 meters) walking\ndistance of any main entrance.\n• Long-term bicycle storage must be within one hundred feet (30 meters) walking distance\nof any functional entry.Which of the following would help a project to earn LT Credit\nGreen Vehicles? (Choose 2)",
  },
  {
    id: 18,
    question: "A school project has it's functional entry within a fourth mile (400-meter) walking distance of an existing bus. Which of the following should be true about the project's ability to earn LT Credit Access to Quality Transit?\n\nA) The school projects should also locate the project on a site that allows pedestrian access to the site from all residential neighborhoods that house the planned student population\nB) The school project should also provide separate bus services for all students\nC) The school project does not have to do anything extra\nD) The project should submit a CIR",
    answer: "In order to earn this credit all projects including schools should locate any functional\nentry of the project within a fourth mile (400 meter) walking distance of existing or planned bus,\nstreetcar, or rideshare stops, or within a half mile (800 meter) walking distance of existing or\nplanned bus rapid transit stops, light or heavy rail stations, commuter rail stations, or commuter\nferry terminals.\nIn addition, school projects should locate the project on a site that allows pedestrian access to\nthe site from all residential neighbourhoods that house the planned student population or\nwalkshed boundary.",
  },
  {
    id: 19,
    question: "A project has identified transit stops within half mile (800 meter) walking distance of an existing light rail station. Which of the following should the project team do to earn LT Credit Access to Quality Transit? (Choose 2)\n\nA) Classify transit by type\nB) Confirm walkability and finally count aggregate trips available at all qualifying transit stops\nC) Count transit types\nD) Identify more transit stops within half mile radius",
    answer: "Here is a summary of all the steps projects should follow to earn this credit: Identify\ntransit stops within half mile radius, classify transit by type, confirm walkability, and count\naggregate trips available at all qualifying transit stops.",
  },
  {
    id: 20,
    question: "To protect sensitive land what could be done?\n\nA) Locating a building in an area with existing infrastructure\nB) Locate the project within the boundary of a development certified under LEED for Neighborhood Development.\nC) Locate development footprint on a previously developed land\nD) Protect 40% of the greenfield area on the site from all development",
    answer: "Sensitive Land Protection Requirements:\nOption 1. Locate the development footprint on land that has been previously developed.\nor\nOption 2. Locate the development footprint on land that has been previously developed or that\ndoes not meet the following criteria for sensitive land:\n• Prime farm land defined by U.S. Code of Federal Regulations\n• Wetlands: Areas on or within fifty feet (15 meters) of a wetland, except for minor\nimprovements\n• Public parkland\n• Areas below floodplains: subject to a 1% or greater chance of flooding in any given year\n• Areas that are a habitat for threatened or endangered specie so land close to lakes,\nstreams, or other bodies of water.\n• Areas on or within one hundred feet (30 meters) of a water body, except for minor\nimprovements.",
  },
  {
    id: 21,
    question: "Which of the following encourages development in locations with existing infrastructure?\n\nA) Building on farmland\nB) Developing greenfields\nC) Selecting infill sites\nD) Building on forest land",
    answer: "Infill sites utilize existing infrastructure and reduce the need for new roads or utilities.\nGreenfields and farmlands should be avoided to preserve open space.",
  },
  {
    id: 22,
    question: "What is a key requirement to achieve LT Credit: Access to Quality Transit?\n\nA) Transit must be within 2 miles of the project site\nB) Transit must provide weekend service\nC) Transit must be within a ¼ mile walk for bus and ½ mile for rail\nD) Transit must have 2 or more lines",
    answer: "The standard is a ¼ mile for bus and ½ mile for rail or ferry. The other options may be\nbeneficial, but they are not the defined thresholds.",
  },
  {
    id: 23,
    question: "Which of the following is NOT a basic service defined in LT Credit: Surrounding Density & Diverse Uses?\n\nA) Supermarket\nB) ATM\nC) Public Park\nD) Car dealership",
    answer: "Basic services include daily needs like groceries, banks, and parks. A car dealership\nis not considered a basic service.",
  },
  {
    id: 24,
    question: "Which transportation demand management strategy is LEAST likely to reduce vehicle miles travelled?\n\nA) Providing carpool-only lanes\nB) Offering ride-matching programs\nC) Constructing additional parking\nD) Encouraging telecommuting",
    answer: "More parking tends to increase car use rather than reduce it, undermining TDM\ngoals.",
  },
  {
    id: 25,
    question: "How can bicycle infrastructure support LEED goals? (Choose 2)\n\nA) Increasing motorbike access\nB) Providing secure long-term bike storage\nC) Placing racks within 100 ft of entrances\nD) Limiting bike access to reduce congestion",
    answer: "Long- and short-term bicycle storage encourages biking, which reduces emissions.",
  },
  {
    id: 26,
    question: "What defines a high-priority site under LEED?\n\nA) Site adjacent to a water body\nB) Site listed by EPA as a National Priorities List site\nC) Site in a forest preserve\nD) Site zoned for agriculture",
    answer: "High-priority sites include brownfields and EPA-listed sites, encouraging their\nredevelopment.",
  },
  {
    id: 27,
    question: "What is NOT a benefit of reducing parking footprint?\n\nA) Less stormwater runoff\nB) Lower heat island effect\nC) Reduced building height\nD) Preserved open space",
    answer: "Building height is unrelated to parking footprint.",
  },
  {
    id: 28,
    question: "Projects pursuing LEED should discourage which of the following parking strategies?\n\nA) Shared parking\nB) Structured underground parking\nC) Surface parking without shade\nD) Preferred parking",
    answer: "Unshaded surface parking increases heat islands and stormwater runoff.",
  },
  {
    id: 29,
    question: "A project is adjacent to multiple basic services, but pedestrian access is blocked. What is the LEED implication?\n\nA) Full credit is awarded\nB) Partial credit is awarded\nC) Credit is not awarded\nD) Only if transit is nearby",
    answer: "Physical access via walkable routes is necessary to earn credit for diverse uses.",
  },
  {
    id: 30,
    question: "Which of the following best explains the purpose of the LEED Project Boundary?\n\nA) To define landscaping scope only\nB) To include only building interior\nC) To define what is included in LEED calculations\nD) To outline legal property lines only",
    answer: "The project boundary defines the area used for LEED evaluation, including all\nimpacted land.",
  },
  {
    id: 31,
    question: "What strategy could be applied to minimize the heat island effect on Low Sloped Roofs?\n\nA) Providing underground parking\nB) Increasing the amount of roof insulation\nC) Painting the roof with a high SRI coating\nD) Covering the roof with recycled materials",
    answer: "Installing reflective roof surfaces is an option to reduce heat island effect. Low\nSloped Roofs shall rely on roofing materials that have an SRI equal to or greater than Initial SRI\n82 or 3-year aged SRI 64. For steep sloped roofs, the recommended initial SRI is 39 or 3 year\naged SRI of 32.",
  },
  {
    id: 32,
    question: "Which phenomenon occurs when light from a parking area spreads and provide surplus lighting to a neighbourhood park?\n\nA) Lighting power density\nB) Light division\nC) Light trespass\nD) Light shielding",
    answer: "The spilling of light beyond the site boundary is called light trespass. Projects should\nshield fixtures to prevent light trespass.",
  },
  {
    id: 33,
    question: "How could rainwater runoff be minimized?\n\nA) Minimising the quantity of open space in the project boundary\nB) Installing a vegetated roof\nC) Replacing native plants with turf grass to capture and filter the water\nD) Locating the building forty feet from a water body",
    answer: "By increasing the area of permeable surfaces, such as vegetated roofs, porous\npavements, open grid pavements and landscaped areas, rainwater runoff could be minimized.\nLet's look at other answer choices:\n▪ Replacing native plants with turf grass to capture and filter the water: Replacing the\nlandscape area with another landscape type will not have a negative or positive effect\non surface run-off as both surfaces (before and after) are permeable. However from a\nwater efficiency standpoint, turf grass should be the least preferred option as it\nconsumes much more water than native plant species.\n▪ Locating the building forty feet away from water body: This does not affect rainwater\nrunoff. On the other hand this affect LT Credit Sensitive Land Protection. Buildings\nshould be located at least fifty feet of wetlands or within one hundred feet of water\nbodies.\n▪ Minimizing the quantity of open space will increase rainwater run-off.",
  },
  {
    id: 34,
    question: "If a project team decided to implement an underground parking, it would positively correlate to which of the following credit area?\n\nA) Parking capacity\nB) Heat island effect\nC) Community connectivity\nD) Pedestrian access",
    answer: "Covered parking or underground parking reduces Heat Island Effect. It does not have\nany effect on any other answer choice.",
  },
  {
    id: 35,
    question: "What information is needed to calculate the SRI of a material? (Choose 2)\n\nA) Reflectance\nB) Emissivity\nC) Thermal gradient\nD) Thickness of the material",
    answer: "The two factors considered in the calculation of the SRI value of a material are the\nemissivity and reflectance.  Thickness and thermal gradient of material are not taken into\nconsideration.",
  },
  {
    id: 36,
    question: "Which strategies could be applied to minimize the pollution from rainwater runoff? (Choose 2)\n\nA) Open grid paving\nB) Increasing parking footprint\nC) Impervious concrete, hardscapes\nD) Increasing the building footprint\nE) Rain gardens",
    answer: "Rain gardens and open grid paving both would work to minimize pollution from\nrainwater runoff by allowing water to absorb versus have the change to runoff.  Increasing the\nbuilding or parking footprints would not minimize rainwater runoff.  Increasing concrete,\nhardscapes would have the opposite impact.",
  },
  {
    id: 37,
    question: "A commercial building project designated a parking lot. Which strategy could be utilized to scale down the heat island effect?\n\nA) Designate preferred parking spaces\nB) Provide covered parking with PV panels\nC) Encourage occupants to use public transportation one day a week\nD) Use black asphalt for the parking lot",
    answer: "Provide covered parking, especially with PV panels, would be an effective strategy to\nreduce the heat island effect.  Designating preferred parking spaces has no impact on the heat\nisland effect.",
  },
  {
    id: 38,
    question: "What does the emissivity of a material refer to?\n\nA) How hot a surface would get relative to standard black and standard white surface\nB) The environmental benefits of the material over time\nC) Measure of a material's ability to reflect sunlight (including the visible, infrared, and ultraviolet wavelengths) on a scale of 0 to 1\nD) The ratio of energy radiated by a particular material to energy radiated by a black body at the same temperature",
    answer: "Emissivity is defined as the ratio of radiation emitted by a surface to the radiation\nemitted by a black body at the same temperature. It is measured on a scale of 0 to 1, with 0\nbeing the most reflective and 1 being the black body (least reflective).",
  },
  {
    id: 39,
    question: "What is true about implementing an erosion and sedimentation control plan for the grading of a Greenfield site?\n\nA) The plan must address at least 50% of the LEED Project Boundary\nB) The plan must address at least 75% of the property boundary\nC) The plan must be approved by USGBC\nD) The plan must follow the EPA Construction General Permit or local standards and codes (whichever is more stringent)",
    answer: "Erosion and sedimentation control plan for all construction activities associated\nmust conform to one of these options, whichever is more stringent:\n1) The erosion and sedimentation requirements of the 2012 U.S. Environmental Protection\nAgency (EPA) Construction General Permit (CGP).\n2) Local equivalent.",
  },
  {
    id: 40,
    question: "Which of the following are environmental hazards due to rainwater runoff? (Choose 3)\n\nA) Heat island effect\nB) Sedimentation\nC) Discharges of potential pollutants to water bodies and wetlands\nD) Pollution\nE) Ozone depletion",
    answer: "Three hazards of rainwater runoff are sedimentation, pollution and discharges of\npotential pollutants to water bodies and wetlands.  Ozone depletion and heat island effect are\nnot related to rainwater runoff directly.",
  },
  {
    id: 41,
    question: "The following strategy cannot reduce the heat island effect of a parking area:\n\nA) Placing the parking spaces under the building\nB) Using open grid paving\nC) Planting trees that will provide shade\nD) Painting the parking lot with a material with low SRI value",
    answer: "Installing materials with low SRI value doesn't reduce the Heat Island Effect. High\nSRI value materials and paints will be helpful such as white and gray concrete surfaces.",
  },
  {
    id: 42,
    question: "Which of the following must be true for a project to earn LEED Certification?\n\nA) Plan and implement a rainwater management plan\nB) Plan and implement an erosion and sedimentation control plan\nC) Earn three credits under sustainable sites\nD) Plan and implement a LEED Project Management Plan",
    answer: "Planning and implementing an erosion and sedimentation control plan will help a\nproject comply with a prerequisite. Remember, all prerequisites are mandatory for LEED\nCertification and credits are optional.",
  },
  {
    id: 43,
    question: "What is true regarding a material's emittance and albedo?\n\nA) Emittance and albedo are combined to determine a material's SRI value\nB) Emittance is based on a material's albedo\nC) A material's emittance and albedo mean the same thing\nD) Emittance and albedo are used to calculated a materials perviousness",
    answer: "Albedo/Reflectance is the ability of a surface to reflect sunlight on a scale of 0 to 1,\nwith 0 being the least reflective and 1 being the most reflective. Emittance and albedo are\ncombined to determine a material's SRI value.",
  },
  {
    id: 44,
    question: "Which of the following strategies best replicate natural site hydrology processes, and manage on site runoff from the developed site?\n\nA) Providing parking undercover\nB) Low impact development (LID) and green infrastructure (GI) strategies\nC) Reducing building footprint\nD) Reducing parking capacity",
    answer: "LID or Low Impact Development and GI or green infrastructure strategies best\nreplicate natural site hydrology processes and manage on site runoff from the developed\nsite.  The other answer choices do not adequately address both of these factors.",
  },
  {
    id: 45,
    question: "In a LEED Project, which of the following strategies would help conserve biodiversity the most?\n\nA) Planting a variety of indigenous plants\nB) Increasing open space and covering it with turf grass\nC) Installing a rock garden\nD) Installing a dry pond planted with invasive plants",
    answer: "The strategy that best encourages conservation of biodiversity is planting a variety of\nindigenous plants.",
  },
  {
    id: 46,
    question: "What is the purpose of an integrated pest management (IPM) plan in LEED?\n\nA) To increase the use of pesticides\nB) To monitor light pollution\nC) To manage pests with minimal environmental impact\nD) To ensure parking spaces are pest-free",
    answer: "IPM minimizes pesticide use and promotes natural pest control.",
  },
  {
    id: 47,
    question: "Which of the following materials contributes most to the heat island effect?\n\nA) White concrete\nB) Open-grid paving\nC) Black asphalt\nD) Vegetated roof",
    answer: "Black asphalt absorbs the most heat, exacerbating urban heat islands.",
  },
  {
    id: 48,
    question: "Which is a goal of construction activity pollution prevention?\n\nA) Reducing VOCs\nB) Managing worker safety\nC) Reducing soil erosion and waterway sedimentation\nD) Maximizing lighting efficiency",
    answer: "This is a prerequisite to protect water bodies during site work.",
  },
  {
    id: 49,
    question: "What is the SRI threshold for steep-sloped roofs in LEED v4?\n\nA) 64\nB) 82\nC) 32\nD) 39",
    answer: "For steep slopes, initial SRI should be ≥39.",
  },
  {
    id: 50,
    question: "Which landscape design would best promote biodiversity?\n\nA) Turf lawn with sprinklers\nB) Native plants and pollinator-friendly species\nC) Decorative gravel with palm trees\nD) Monoculture garden of tulips",
    answer: "Native and diverse plantings support local fauna and reduce resource use.",
  },
  {
    id: 51,
    question: "To minimize light pollution, which design strategy is most effective?\n\nA) Use brighter lights to reduce shadows\nB) Angle fixtures downward\nC) Use clear glass in windows\nD) Increase the number of fixtures",
    answer: "Shielding fixtures prevents light trespass and uplighting.",
  },
  {
    id: 52,
    question: "What is the primary benefit of open space in LEED?\n\nA) Creating extra parking\nB) Allowing future expansion\nC) Supporting ecosystem services and human health\nD) Reducing construction costs",
    answer: "Open space enhances natural habitats and provides restorative benefits to\noccupants.",
  },
  {
    id: 53,
    question: "What strategy would LEAST contribute to stormwater management?\n\nA) Pervious pavers\nB) Green roofs\nC) Turf grass lawns\nD) Rainwater harvesting systems",
    answer: "Turf often requires chemical treatment and is less permeable than native vegetation.",
  },
  {
    id: 54,
    question: "Which of the following supports soil and water quality during construction?\n\nA) Applying mulch to exposed soil\nB) Compacting all soil before planting\nC) Installing streetlights early\nD) Using petroleum-based herbicides",
    answer: "Mulch protects soil from erosion and runoff.",
  },
  {
    id: 55,
    question: "What factor is NOT part of SRI?\n\nA) Albedo\nB) Emissivity\nC) Reflectance\nD) Porosity",
    answer: "SRI considers reflectance and emissivity, but not porosity.",
  },
  {
    id: 56,
    question: "What type of fixtures use the least amount of water?\n\nA) Reclaimed water fixtures\nB) WaterSense fixtures\nC) ENERGY STAR fixtures\nD) Greywater fixtures",
    answer: "WaterSense is an EPA Certification awarded to fixtures that use less water than\ncomparable fixtures.  Energy Star does not certify plumbing fixtures.",
  },
  {
    id: 57,
    question: "Potable water comes from what sources? (Choose 2)\n\nA) Wells\nB) Cooling towers\nC) Municipal water supply\nD) Stormwater cisterns",
    answer: "Potable water is water that meets or exceeds EPA's drinking water standards and\ncomes from wells or the municipal water supply.",
  },
  {
    id: 58,
    question: "Which of the following strategies does not help a green building project achieve a water efficient landscape?\n\nA) Installing hardscapes\nB) Adaptive plantings\nC) Replacing perennials with native plants\nD) Overhead sprinklers",
    answer: "Overhead sprinklers in general contribute to runoff and evaporation by wind and sun.\nDrip irrigation would have been an efficient method as compared to overhead sprinklers. All\nother answer choices are strategies that would help a project reduce potable water demand for\nlandscape irrigation. This question can also be framed in a different way where you are required\nto choose multiple strategies that would assist a project conserve water for landscape\nirrigation.",
  },
  {
    id: 59,
    question: "Which of the following project areas will benefit from rainwater harvesting?\n\nA) Minimising site hardscapes\nB) Reducing fertilization needs for the landscape\nC) Minimising impervious areas\nD) Reducing rainwater runoff\nE) Minimising heat island effect",
    answer: "Rainwater harvesting reduces the quantity of rainwater runoff on a project. Other\nanswer choices are not affected by harvesting rainwater. Other areas where rainwater\nharvesting would help include: Reducing potable water demand for irrigation, reducing potable\nwater demand for cleaning hardscapes, toilet flushing, etc.",
  },
  {
    id: 60,
    question: "Which of the following variables are used in determining Full Time Equivalent (FTE) Calculations?\n\nA) The types of flush and flow fixtures used\nB) The flush and flow rates from the EPAct of 1992\nC) The type of building occupant (full-time, part-time, transient) and the hours worked per week\nD) The amount of water used in the baseline and design cases\nE) Building area",
    answer: "The type of building occupant (full-time, part-time, transient) and the hours worked\nper week. Understand the definition of FTE. This is something that is used for many calculations\nunder a LEED Project such as WE, IEQ, EA, etc. The type of occupant and the hours they work\neach week are used to determine the number of FTEs.",
  },
  {
    id: 61,
    question: "Fertilised landscape plantings can create new sources of pollution in conventional development if what is not controlled?\n\nA) Project density\nB) Landscape irrigation\nC) Rainwater runoff\nD) Parking capacity",
    answer: "Ideally, fertilisers should stay in place where it is applied to as fertilisers running into\nthe water system can cause pollution. Factors that would contribute to this type of pollution\ninclude uncontrolled surface water flow (from excess irrigation) or run-off from rainfall. Surface\nrun-off increase the problem by carrying away the fertilizer into surrounding streams and other\nwater bodies. The answer choice \"Landscape irrigation\" is the second-best choice or can be a\nprobable answer if it provided more details. Other answer choices have nothing to do with\nirrigation or fertilisers.",
  },
  {
    id: 62,
    question: "Which of the following strategies will assist a project to control, hold and reduce rainwater runoff?\n\nA) Reduce the size of the building footprint\nB) Install pervious pavement\nC) Direct runoff into dry ponds\nD) Increase the area of permeable surfaces",
    answer: "Carefully read the question. \"hold\" or \"retain\" is the keyword that will help you\neliminate other answer choices. Directing runoff into dry ponds or detention ponds helps a\nproject not only to reduce surface run-off but also assists to hold it for a period of time, usually\ntwenty four to forty eight hours depending on the design. All other answer choices help reduce\nsurface run-off but does not retain the water like detention ponds do.",
  },
  {
    id: 63,
    question: "Which of the following strategies does not help achieve a water efficient landscape?\n\nA) Green roof\nB) Drip irrigation\nC) Planting native plants\nD) Micro misters and sprayers\nE) Planting adaptive plants",
    answer: "Green roof does not necessarily reduce potable water consumption especially since\nwe don't know what plants were used for the green roof. Green roof with native plant species\nwould contribute to a water efficient landscape. In general, green roofs help with reducing the\nheat island effect, reducing run-off or stormwater management. They also provide good\ninsulation to a building thereby contributing to energy efficiency. Depending on whether the roof\nis accessible to building users, it can contribute to other sustainability areas as well.\nAll other answer choices assist a project in achieving a water efficient landscape. This question\ncan also be presented in a different way where you are required to pick multiple answers that\ncontribute to a water efficient landscape.",
  },
  {
    id: 64,
    question: "EPAct 1992 does not address what type of water consuming devices? (Choose 2)\n\nA) Boilers\nB) Cooling towers\nC) Kitchen faucets\nD) Urinals\nE) Showerheads",
    answer: "EPAct only addresses flush and flow fixtures.",
  },
  {
    id: 65,
    question: "If local code permits, what types of water may be used for flushing toilets? (Choose 3)\n\nA) Black water\nB) Graywater\nC) Rainwater\nD) Dishwasher water\nE) Reclaimed water\nF) Waste water",
    answer: "Some states in the U.S and local codes prohibit projects from using graywater,\nrainwater harvesting and reclaimed water. If code permits, these water sources maybe used to\nflushing toilets, cleaning, landscape irrigation, etc. However, codes does not permit the use of\nblack water or waste water without being treated. Dishwater water is considered as waste\nwater.",
  },
  {
    id: 66,
    question: "What minimum indoor water savings should a LEED Project achieve to earn LEED Certification under the LEED v4 BD+C Rating System?\n\nA) 0%\nB) 10%\nC) 30%\nD) 20%",
    answer: "The question tests your knowledge on prerequisites. All projects should comply with\nprerequisite requirements to earn LEED Certification. Remember that prerequisites are\nmandatory, and credits are optional. The Indoor Water Use Reduction prerequisite requires a\n20% reduction of the design case compared to the baseline case.",
  },
  {
    id: 67,
    question: "What is an environmental benefit of using water efficient landscape irrigation?\n\nA) Preserving aquifers\nB) Reduced heat islands\nC) Increased irrigation efficiency\nD) Increased energy efficiency",
    answer: "Note the keyword here is \"environmental\" benefit. Water efficient landscaping helps\nreduce the need from potable water from local and regional aquifers. Reducing potable water\nuse preserves aquifers.",
  },
  {
    id: 68,
    question: "What percentage of domestic hot water must be metered to earn LEED Certification?\n\nA) 0%\nB) 50%\nC) 25%\nD) 100%",
    answer: "Note the keyword here is \"to earn LEED Certification\" . The question is testing your\nknowledge on prerequisite building level water metering. To comply with the prerequisite,\nprojects have to install permanent water meters that measure total potable water use for\nbuilding & associated grounds and commit to sharing the results with USGBC for a five-year\nperiod. There are no % requirements for the prerequisite. However, for the credit, there is an\n80% requirement.",
  },
  {
    id: 69,
    question: "The project owner for a campus project wants his team to support water management and identify opportunities for additional water savings by tracking water consumption. Which of the following strategies should the campus project do to meet the owner's requirements?\n\nA) Install permanent water meters that measure total potable water use for building & associated grounds\nB) Choose native plant species\nC) Projects should use water efficient fixtures\nD) Project should reduce the projects landscape water requirement (LWR) by at least 50% from the baseline\nE) Project should implement xeriscaping on the site to decrease outdoor water use",
    answer: "Install permanent water meters that measure total potable water use for building &\nassociated grounds. The question is testing your knowledge on the \"intent\" of water metering\nprerequisite/credit. The intent of the water metering credit and prerequisite is to support water\nmanagement and identify opportunities for additional water savings by tracking water\nconsumption.\nTo meet the intent, projects should install permanent water meters that measure total potable\nwater use for building & associated grounds and commit to sharing the results with USGBC for a\nfive-year period.",
  },
  {
    id: 70,
    question: "A new construction project must show that it either requires no irrigation, or uses at a minimum ____ % from the baseline.\n\nA) 50%\nB) 20%\nC) 30%\nD) 25%",
    answer: "The keyword here is \"must\" . The question tests your knowledge on the WE\nPrerequisite Outdoor Water Use Reduction. A new construction project must show that it either\nrequires no irrigation (Option 1) or uses at a minimum 30% from the baseline (Option 2).\nNote that reductions for the 30% must be achieved through plant species selection and\nirrigation system efficiency. Additional reductions beyond 30%  (for the credit) may be achieved\nusing any combination of efficiency, alternative water sources, and smart scheduling\ntechnologies.\nLEED v4 emphasises on efficiency first. Alternate water sources are only used for reductions\nbeyond 30%. Regarding point distribution for the related credit, a 50%  reduction from baseline\nis equal to one point and 100%  reduction from baseline = 2 points.",
  },
  {
    id: 71,
    question: "What does the WaterSense label guarantee?\n\nA) The fixture has low embodied energy\nB) The fixture uses 20% less water than average without sacrificing performance\nC) The fixture is ENERGY STAR certified\nD) The fixture is made from recycled plastic",
    answer: "WaterSense is an EPA label that certifies fixtures meet strict efficiency and\nperformance criteria, saving at least 20% water.",
  },
  {
    id: 72,
    question: "What is the purpose of submetering in water use monitoring?\n\nA) Reduce irrigation needs\nB) Allow tenants to access solar energy\nC) Track usage by end use (e.g., cooling, irrigation)\nD) Increase potable water demand",
    answer: "Submetering helps track specific uses and identify leaks or inefficiencies in the\nwater system.",
  },
  {
    id: 73,
    question: "Which type of plant requires the least amount of irrigation in most climates?\n\nA) Annuals\nB) Turf grass\nC) Native plants\nD) Ornamentals",
    answer: "Native plants are adapted to local conditions and usually thrive without\nsupplemental irrigation.",
  },
  {
    id: 74,
    question: "Which water strategy is discouraged under LEED v4?\n\nA) Rainwater harvesting\nB) Drip irrigation\nC) Irrigating turf grass with potable water\nD) Use of low-flow toilets",
    answer: "Potable water use for turf grass irrigation is discouraged due to high consumption\nwith low ecological value.",
  },
  {
    id: 75,
    question: "Which system would BEST reduce both indoor and outdoor potable water use?\n\nA) A high-efficiency HVAC system\nB) Low-flow kitchen faucets\nC) A graywater recycling system\nD) A green roof",
    answer: "Water from graywater recycling systems can be used for non-potable purposes like\nirrigation and toilet flushing, which reduces both indoor and outdoor potable water use.",
  },
  {
    id: 76,
    question: "What factor is used to estimate landscape water requirements?\n\nA) Turf species\nB) Irrigation scheduling\nC) Evapotranspiration rate\nD) Plant color",
    answer: "Evapotranspiration combines evaporation and plant water use to determine\nirrigation needs.",
  },
  {
    id: 77,
    question: "Which of the following strategies supports cooling tower water use efficiency?\n\nA) Using black roofs\nB) Increasing blowdown frequency\nC) Monitoring conductivity and cycles of concentration\nD) Avoiding maintenance",
    answer: "Monitoring conductivity allows optimized operation and water reuse before\nblowdown.",
  },
  {
    id: 78,
    question: "What is the baseline indoor water use rate based on for LEED calculations?\n\nA) Actual flow rates of installed fixtures\nB) Local utility data\nC) EPAct 1992 values\nD) Energy modeling software",
    answer: "LEED uses EPAct 1992 baseline values for toilets, urinals, faucets, and\nshowerheads.",
  },
  {
    id: 79,
    question: "Which of the following water sources is typically NOT allowed for reuse in irrigation without treatment?\n\nA) Stormwater\nB) Cooling tower blowdown\nC) Rainwater\nD) Graywater",
    answer: "Blowdown often contains chemicals and minerals; treatment is usually required\nbefore reuse.",
  },
  {
    id: 80,
    question: "Why are Water Use Reduction prerequisites important for LEED certification?\n\nA) They earn bonus Innovation points\nB) They reduce the construction timeline\nC) They are required to be eligible for any LEED certification\nD) They ensure regional priority credits",
    answer: "Prerequisites like the 20% indoor water use reduction are mandatory for\ncertification.",
  },
  {
    id: 81,
    question: "LEED buildings consume how much less energy than the national average?\n\nA) 20%\nB) 18%\nC) 26%\nD) 24%",
    answer: "2. What environmental issue is associated with refrigerants used in HVAC&R systems?\na) Depletion of Earth's stratospheric ozone layer\nb) Increased use of fossil fuels\nc) Pollution of water bodies\nd) Increased air pollution",
  },
  {
    id: 82,
    question: "ASHRAE 90.1-2010 is used for which of the following project areas?\n\nA) Measuring a project's exterior lighting power density\nB) Determining the baseline water use reduction of a project\nC) Determining how efficient a refrigerant is\nD) Measuring the quantity of rainwater runoff for the project boundary",
    answer: "Exterior lighting can impact nighttime visibility and nocturnal life. Light pollution\nreduction is achieved by not exceeding the lighting power densities that are defined in ASHRAE\n90.1-2010.",
  },
  {
    id: 83,
    question: "Which is NOT a naturally occurring refrigerant?\n\nA) HFC\nB) NH3\nC) HC\nD) CO2",
    answer: "Make sure you do not confuse HC, which is good refrigerant, with HFC or HCFC,\nwhich are refrigerants that cause environmental issues.",
  },
  {
    id: 84,
    question: "What standard helps businesses and households compare and select clean renewable energy options?\n\nA) Green Label\nB) Green Score\nC) Green Seal\nD) Green-e",
    answer: "Green-e: LEED accepts Green-e certified power as a Green Power source.",
  },
  {
    id: 85,
    question: "Green power refers to electricity products that include significant proportions of electricity generated from energy resources that are:\n\nA) Locally harvested\nB) Green Seal Certified\nC) Renewable\nD) Derived from the sun",
    answer: "The term 'green power' refers to electricity products that include significant\nproportions of electricity generated from energy resources that are both renewable and\nenvironmentally preferable.\nThe LEED credit for 'Green Power' refers to off-site renewable energy, not on-site renewable\nenergy. This is often a source of confusion because the media uses the term 'green power' to\nrefer to any type of renewable energy.",
  },
  {
    id: 86,
    question: "What does not meet LEED requirements for minimising the negative impacts of refrigerants on the environment?\n\nA) Designing a building that does not use chemical refrigerants\nB) Selecting refrigerants with zero or low ozone depletion potential (ODP) and minimal global warming potential (GWP)\nC) Designing a building with natural ventilation\nD) Reducing the annual leakage rate of refrigerants to 10% or less",
    answer: "When phasing out CFC-based refrigerants or when a phase out is not economically\nfeasible, LEED requires reducing the annual leakage of CFCs to 5% or less using EPA Clean Air\nAct procedures. This applies to CFCs but any new building should not have a refrigeration\nsystem that leaks 10% of the refrigerant annually.",
  },
  {
    id: 87,
    question: "How is lighting power density (LPD) determined?\n\nA) By conducting energy modeling using special software\nB) By calculating the energy consumption divided by the square feet in a building\nC) By measuring the installed lighting power per unit area\nD) By submetering a building's energy use",
    answer: "Lighting power density is the installed lighting power per unit area (the amount of\nelectrical power used to illuminate a space). It is usually expressed in Watts per unit of area.\nReducing the lighting power density can reduce energy use.",
  },
  {
    id: 88,
    question: "A project team is pursuing LEED certification for a new office building. To comply with the EA Prerequisite: Fundamental Commissioning and Verification, which of the following is NOT a required task?\n\nA) Performing full building envelope commissioning.\nB) Appointing a Commissioning Authority (CxA).\nC) Developing a Current Facilities Requirements and Operations and Maintenance (O&M) Plan.\nD) Addressing mechanical, electrical, plumbing, and renewable energy systems related to energy, water, IEQ, and durability.",
    answer: "The EA Prerequisite: Fundamental Commissioning and Verification requires\ncommissioning of specific building systems (mechanical, electrical, plumbing, and renewable\nenergy) as they relate to energy, water, indoor environmental quality, and durability. While the\nbuilding envelope must be covered in the Owner's Project Requirements (OPR) and Basis of\nDesign (BOD), full envelope commissioning is only required when pursuing EA Credit: Enhanced\nCommissioning, Option 2.",
  },
  {
    id: 89,
    question: "A project team is using energy simulation to demonstrate compliance with EA Prerequisite: Minimum Energy Performance for a new construction project. The simulation results indicate a baseline building performance with an annual energy cost of $100,000. What is the minimum percentage improvement in energy performance required for LEED compliance?\n\nA) 5%\nB) 3%\nC) 54%\nD) 2%",
    answer: "For new construction projects, EA Prerequisite: Minimum Energy Performance\nrequires a minimum of 5% improvement compared to the baseline building performance, when\nusing whole building energy simulation.",
  },
  {
    id: 90,
    question: "A project is located in a region with a well-established Demand Response (DR) program. To earn EA Credit: Demand Response, what is the minimum contractual commitment the project must have with a qualified DR provider?\n\nA) 6 months\nB) 5 years\nC) 2 years\nD) 1 year",
    answer: "To achieve EA Credit: Demand Response when a program is available the project\nneeds a 1-year contractual commitment with a qualified DR provider.",
  },
  {
    id: 91,
    question: "A project is aiming for EA Credit: Green Power and Carbon Offsets. What is the minimum percentage of the building's energy consumption that must be offset by green power to earn at least 1 point under this credit?\n\nA) 30%\nB) 50%\nC) 10%\nD) 100%",
    answer: "To earn 1 point under EA Credit: Green Power and Carbon Offsets, a minimum of\n50% of the building's energy consumption must be offset by green power through a 5 year\ncontract.",
  },
  {
    id: 92,
    question: "Which of the following is NOT a benefit of commissioning?\n\nA) Minimizes construction call backs\nB) Guarantees a high-performance building regardless of design flaws\nC) Reduces energy consumption\nD) Improves Indoor Environmental Quality (IEQ)",
    answer: "Commissioning cannot fix a bad design. Commissioning makes a good building good\nbut doesn’t make a bad (poorly designed) building better.",
  },
  {
    id: 93,
    question: "A building owner is considering retro-commissioning their existing building. What is the primary goal of retro-commissioning?\n\nA) To improve the building's performance and energy efficiency.\nB) To prepare the building for a major renovation.\nC) To ensure the building meets the original design intent.\nD) To correct design flaws identified during the initial commissioning process.",
    answer: "Retro-commissioning focuses on improving the performance and energy efficiency\nof existing buildings, optimizing systems that may have drifted from their original settings over\ntime.",
  },
  {
    id: 94,
    question: "A project is located in an area where the utility offers a demand response program. To earn LEED points for EA Credit: Demand Response, the project must demonstrate that it can reduce its estimated peak electricity demand by what percentage?\n\nA) 10%\nB) 30%\nC) 20%\nD) 5%",
    answer: "A project needs to reduce its estimated peak electricity demand by 10% when a\ndemand response program is available.",
  },
  {
    id: 95,
    question: "What does commissioning help ensure in a LEED project?\n\nA) Faster construction timelines\nB) All systems perform as intended\nC) Higher resale value\nD) LEED AP certification",
    answer: "Commissioning verifies the building operates as designed, optimizing performance\nand comfort.",
  },
  {
    id: 96,
    question: "What is the primary goal of demand response participation?\n\nA) Lower embodied carbon\nB) Reduce energy bills through daylighting\nC) Shift or reduce energy use during peak periods\nD) Increase HVAC load",
    answer: "Demand response shifts or reduces load to ease stress on the grid and gain financial\nincentives.",
  },
  {
    id: 97,
    question: "What role does ENERGY STAR Portfolio Manager play in LEED?\n\nA) Reporting refrigerant use\nB) Benchmarking whole-building energy performance\nC) Documenting water efficiency\nD) Calculating embodied carbon",
    answer: "ENERGY STAR Portfolio Manager benchmarks energy use intensity (EUI), required for\nEA credits in Existing Buildings.",
  },
  {
    id: 98,
    question: "What minimum energy reduction is required for major renovations to comply with LEED v4?\n\nA) 2%\nB) 3%\nC) 5%\nD) 10%",
    answer: "Major renovations require a 3% reduction versus baseline per the Minimum Energy\nPerformance prerequisite.",
  },
  {
    id: 99,
    question: "Which of the following is NOT typically commissioned under Fundamental Commissioning?\n\nA) Plumbing systems\nB) HVAC systems\nC) Renewable energy systems\nD) Furniture installations",
    answer: "Commissioning focuses on systems that impact energy, water, and indoor\nenvironmental quality, not furniture.",
  },
  {
    id: 100,
    question: "What does Green-e certification verify?\n\nA) Indoor air quality\nB) Low VOC content\nC) Renewable energy sourcing and transparency\nD) Lighting efficiency",
    answer: "Green-e certifies that renewable energy purchases are legitimate and transparent.",
  },
  {
    id: 101,
    question: "Which of the following strategies reduces plug load energy use?\n\nA) Adding extra power strips\nB) Smart power management controls\nC) Using incandescent lighting\nD) Encouraging 24/7 device use",
    answer: "Smart strips or controls turn off devices automatically when not in use.",
  },
  {
    id: 102,
    question: "Which type of refrigerant has the highest Ozone Depletion Potential (ODP)?\n\nA) Ammonia (NH3)\nB) HFCs\nC) CFCs\nD) CO2",
    answer: "CFCs are banned under the Montreal Protocol for their high ODP .",
  },
  {
    id: 103,
    question: "Why is envelope commissioning included in Enhanced Commissioning?\n\nA) To monitor water use\nB) To meet LEED prerequisites\nC) To reduce thermal bridging and energy loss\nD) To ensure electric vehicle readiness",
    answer: "The envelope impacts heating/cooling loads. Commissioning it ensures insulation,\nair sealing, and barriers work as intended.",
  },
  {
    id: 104,
    question: "Which energy modeling standard is most commonly used in LEED projects for baseline performance?\n\nA) ASHRAE 55\nB) ASHRAE 90.1\nC) ASHRAE 62.1\nD) EPA ENERGY STAR",
    answer: "ASHRAE 90.1 is the key energy standard used for modeling baseline energy\nperformance in LEED.",
  },
  {
    id: 105,
    question: "What are examples of waste diversion for construction waste management? Choose 2\n\nA) Disposal in landfills\nB) Reuse\nC) Incineration\nD) Recycling",
    answer: "Recycling and reuse are both considered waste diversion for construction waste.",
  },
  {
    id: 106,
    question: "What provides detailed information on the chemical composition, health effects, safety procedures, and other characteristics of products and materials?\n\nA) Green Seal Certification\nB) Material Safety Data Sheets (MSDS)\nC) Measurement and Verification (M&V) plan\nD) IPMVP Volume III",
    answer: "Material Safety Data Sheets (MSDS) provides detailed information on the chemical\ncomposition, health effects, safety procedures, and other characteristics of products and\nmaterials.",
  },
  {
    id: 107,
    question: "Which items are considered pre-consumer recycled items? Choose 2\n\nA) Cotton insulation manufactured from factory reject denim jeans\nB) Demolition debris used on another project\nC) Steel beams created from metal reclaimed from the manufacturing line\nD) Carpets made from nylon that include scraps reclaimed from production",
    answer: "Pre-consumer recycled content consists of raw material diverted from the waste\nstream during the manufacturing process.",
  },
  {
    id: 108,
    question: "Which of the following is an example of a source control waste reduction strategy?\n\nA) Reusing salvaged materials onsite\nB) Pre-ordering materials cut to size\nC) Installing recycling bins onsite\nD) Using commingled recycling",
    answer: "5. What item would NOT be included in commingled recycling?\na) Food waste\nb) Glass\nc) Cardboard\nd) Metal",
  },
  {
    id: 109,
    question: "What is FSC Certified wood? Choose 2\n\nA) Wood that has been extracted and harvested within 500 miles of the project site\nB) Composite wood that contains post-consumer recycled wood, usually from construction and demolition debris\nC) Composite wood that does not contain any urea formaldehyde\nD) Wood that has been procured from well managed forests",
    answer: "Certified wood has been procured from well managed responsible forests and does\nnot contain any urea formaldehyde.",
  },
  {
    id: 110,
    question: "What is an economic benefit of using Regional Materials?\n\nA) To encourage responsible forest management\nB) Reduced transportation costs\nC) Reduce the use and depletion of finite raw materials\nD) Support the use of local resources",
    answer: "Regional materials offer reduced transportation costs. The other answer choices are\nincorrect as they do not address economic benefits but rather address environmental and\nsocial benefits.",
  },
  {
    id: 111,
    question: "Which of the following is a prerequisite for the Materials & Resources category in LEED v4 BD+C?\n\nA) Material Ingredients Reporting\nB) Construction and Demolition Waste Management Planning\nC) Building Product Disclosure and Optimization - Environmental Product Declarations\nD) Building Life-Cycle Impact Reduction",
    answer: "Construction and Demolition Waste Management Planning is a mandatory\nprerequisite, setting the stage for responsible waste handling. The other options are credits that\noffer points toward LEED certification, not mandatory prerequisites.",
  },
  {
    id: 112,
    question: "A project team is using materials extracted and manufactured within 90 miles of the project site. Assuming the materials also meet a sustainability criterion, what valuation factor can be applied to the cost of these materials?\n\nA) 150%\nB) 200%\nC) 50%\nD) 100%",
    answer: "Materials meeting both the location and sustainability criteria (e.g., FSC certification,\nrecycled content) receive a 200% valuation factor, incentivizing local and responsible sourcing.",
  },
  {
    id: 113,
    question: "In the Construction and Demolition Waste Management Planning prerequisite, what must a written plan include?\n\nA) A list of all materials used on the project.\nB) A list of all subcontractors.\nC) Identification of at least 5 materials targeted for diversion.\nD) The project's total budget.",
    answer: "The plan must identify materials for diversion, showcasing a commitment to\nreducing landfill waste. The other options might be useful for project management, but are not\nspecifically required for the C&D Waste Management Plan.",
  },
  {
    id: 114,
    question: "For the Construction and Demolition Waste Management credit, what is the minimum percentage of waste that must be diverted to achieve Path 1?\n\nA) 50%\nB) 25%\nC) 75%\nD) 95%",
    answer: "Path 1 requires a 50% diversion rate along with diverting a minimum number of\nmaterial streams. Higher percentages are associated with Path 2, which earns more points.",
  },
  {
    id: 115,
    question: "Which of the following is NOT excluded from the Construction and Demolition Waste Management credit calculations?\n\nA) Alternative daily cover (ADC)\nB) Land-clearing debris\nC) Wood scraps from framing\nD) Excavated soil",
    answer: "Wood scraps from framing are considered construction waste and must be included\nin the calculations. Excavated soil, land-clearing debris, and ADC are specifically excluded from\nthe calculations.",
  },
  {
    id: 116,
    question: "For the Building Life-Cycle Impact Reduction credit, what is the minimum percentage of existing building structure, enclosure, and interior structural elements that must be maintained in historic building reuse?\n\nA) 0%\nB) 25%\nC) 50%\nD) 75%",
    answer: "There is no minimum threshold for compliance in historic building reuse.",
  },
  {
    id: 117,
    question: "What is the purpose of a Health Product Declaration (HPD)?\n\nA) To advertise a product's health benefits.\nB) To disclose the ingredients in a product and their associated health hazards.\nC) To guarantee a product's safety.\nD) To keep secret all product ingredients.",
    answer: "HPDs promote transparency by revealing the chemical makeup of products and their\npotential health impacts. HPDs are about disclosure, not guarantees or advertising.",
  },
  {
    id: 118,
    question: "A project team for a new home has selected insulation made partly of recycled newspaper. What type of material is the insulation considered?\n\nA) Salvaged\nB) Post-consumer recycled content\nC) Certified recycled wood content\nD) Rapidly renewable",
    answer: "Insulation partly made of recycled newspapers is an example of post-consumer\nrecycled content which is defined as waste generated by households or commercial, industrial\nand institutional facilities in their role as end users of a product that can no longer be used for\nits intended purpose.",
  },
  {
    id: 119,
    question: "What is the main environmental benefit of reusing existing building materials?\n\nA) Increases floor area\nB) Eliminates the need for HVAC systems\nC) Reduces extraction of raw materials\nD) Decreases site disturbance",
    answer: "Reuse reduces the demand for virgin materials and associated environmental\nimpacts like mining and processing.",
  },
  {
    id: 120,
    question: "What is true about post-consumer recycled content?\n\nA) It includes manufacturing waste\nB) It comes from reuse of product by consumers\nC) It is found only in plastic products\nD) It’s the same as pre-consumer content",
    answer: "Post-consumer content is derived from items used by the end consumer and\ndiverted from landfill after use.",
  },
  {
    id: 121,
    question: "Which documentation is typically required to verify compliance for material ingredient reporting?\n\nA) MSDS\nB) Health Product Declaration (HPD)\nC) FSC Chain-of-Custody Certificate\nD) LEED Reference Guide",
    answer: "HPDs provide ingredient transparency and health hazard information — essential for\nmaterial reporting credits.",
  },
  {
    id: 122,
    question: "What does Environmental Product Declaration (EPD) include? (Choose 2)\n\nA) A product’s water use rate\nB) Lifecycle environmental impacts\nC) Safety procedures for handling\nD) Global warming potential of a product",
    answer: "EPDs are based on life-cycle assessment and include quantified impacts like GWP ,\nacidification, and more.",
  },
  {
    id: 123,
    question: "Which of the following materials would most likely help achieve the MR credit for Rapidly Renewable Materials?\n\nA) Bamboo flooring\nB) Oak wood cabinets\nC) Recycled steel\nD) Granite countertops",
    answer: "Bamboo regrows in <10 years and is a prime example of rapidly renewable material.\nOak and stone are not.",
  },
  {
    id: 124,
    question: "What is the main goal of the Construction and Demolition Waste Management credit?\n\nA) Reduce water consumption during construction\nB) Ensure all waste is sent to landfill\nC) Divert waste from landfills and incineration\nD) Eliminate embodied carbon",
    answer: "The goal is to divert at least 50–75% of project waste through reuse, recycling, or\ndonation.",
  },
  {
    id: 125,
    question: "Which of the following must be included in MR credit calculations?\n\nA) Excavated soil\nB) Demolition debris used on-site\nC) Reused carpet tiles\nD) Land-clearing debris",
    answer: "Reused materials like carpet tiles are included. Excavated soil and land-clearing\ndebris are excluded.",
  },
  {
    id: 126,
    question: "What does chain-of-custody certification for FSC wood ensure?\n\nA) Carbon neutrality\nB) High recycled content\nC) That wood comes from responsibly managed forests\nD) That the wood is free of VOCs",
    answer: "FSC ensures wood has been responsibly harvested and tracked from forest to final\nproduct.",
  },
  {
    id: 127,
    question: "What type of recycling system combines all recyclables into a single container?\n\nA) Source separation\nB) Single-stream recycling\nC) Dual-stream recycling\nD) Hazardous material management",
    answer: "Single-stream systems collect all recyclables together, later sorted at a facility.",
  },
  {
    id: 128,
    question: "What is the purpose of a Life Cycle Assessment (LCA)?\n\nA) To evaluate indoor air quality\nB) To determine total building cost\nC) To assess environmental impacts of materials across their lifespan\nD) To measure VOC emissions",
    answer: "LCA considers raw material extraction, manufacturing, transport, use, and end-of-\nlife impacts.",
  },
  {
    id: 129,
    question: "The CRI Green Label Plus Certification program certifies what type of building material?\n\nA) Carpet\nB) Paint\nC) Wood Products\nD) Adhesives",
    answer: "The CRI Green Label Plus Certification program certifies carpet.",
  },
  {
    id: 130,
    question: "The SMACNA guidelines address what sustainable design issue?\n\nA) VOC Content\nB) Construction Waste Management\nC) Refrigerant Use\nD) Indoor air quality\nE) Stormwater Management",
    answer: "SMACNA guidelines must be met to address indoor air quality.",
  },
  {
    id: 131,
    question: "Which of the following is NOT considered an environmental factor of thermal comfort?\n\nA) Radiant Temperature\nB) Air Speed\nC) Humidity\nD) Air Temperature\nE) Space Volume",
    answer: "Air temperature, radiant temperature, air speed and humidity are all environmental\nfactors of thermal comfort.  Space volume is not considered an environmental issue of thermal\ncomfort.",
  },
  {
    id: 132,
    question: "Demand-controlled ventilation is typically adjusted in response to what factor?\n\nA) Carbon dioxide concentrations in densely populated spaces\nB) A time schedule\nC) Occupant requests to the building operator\nD) VOC concentrations",
    answer: "Demand-controlled ventilation systems are typically adjusted in response to carbon\ndioxide concentrations.  Monitoring such concentrations and having notification systems in\nplace when concentrations exceed set points is critical.",
  },
  {
    id: 133,
    question: "In addition to prohibiting smoking within the building, where is it also important to prohibit smoking to reduce occupant exposure to airborne chemicals? (Choose 2)\n\nA) In covered parking spaces\nB) In wooded areas\nC) In designated smoking areas\nD) Near building entrances\nE) Adjacent to building air intakes",
    answer: "To ensure a smoke free environment, smoking should be prohibited near building\nentrances and building air intakes as well as within the building itself.",
  },
  {
    id: 134,
    question: "Increasing ventilation will often times have a negative effect on which of the following credits?\n\nA) Optimize Energy Performance\nB) Outdoor Air Delivery Monitoring\nC) Construction IAQ Management Plan: Before Occupancy\nD) Heat Island Effect: Roof",
    answer: "Increasing ventilation can often impact energy consumption, negatively impacting\nOptimize Energy Performance credit performance.",
  },
  {
    id: 135,
    question: "Aerosol adhesives are subject to compliance with which of the following?\n\nA) Sheet Metal and Air Conditioning National Contractors Association (SMACNA)\nB) South Coast Air Quality Management District (SCAQMD)\nC) Green Seal Standard GC-03\nD) Carpet and Rug Institute's Green Label program",
    answer: "Green Seal Standard applies to paintings, coatings and aerosol adhesives.",
  },
  {
    id: 136,
    question: "A facility manager is integral to LEED for Existing Building certifications. What preventative routine tasks should they perform to ensure a high level of IAQ?\n\nA) Use native landscaping\nB) Monitor Heat Island Reduction\nC) Reduce runoff volume of rainwater\nD) Replace air filters & Calibrating sensors",
    answer: "Checking the CO2 sensors and the outdoor airflow monitors as well as replacing\nfilters are tasks the facility manager could do periodically to make sure the system is\nfunctioning as designed and to prevent air quality issues.",
  },
  {
    id: 137,
    question: "There are harmful and benign emissions as a result of our lifestyles. Which one of the following is a cancer-causing radioactive gas that can be found in the ground, groundwater, or building materials?\n\nA) Propane\nB) Radon\nC) CFC\nD) HCFC",
    answer: "Radon is an odorless, tasteless and invisible gas produced by the decay of naturally\noccurring uranium in soil and water. Radon is found in outdoor air and in the indoor air of\nbuildings of all kinds. Radon is a proven carcinogen and exposure to radon is the second leading\ncause of lung cancer after smoking.",
  },
  {
    id: 138,
    question: "Apple Inc. promotes an open-office concept but also wants to use daylighting for entire floors which has a number of trade-offs. How can they ensure that everyone receives adequate light?\n\nA) Installing Compact fluorescent lamps\nB) Reducing light pollution\nC) Zoned daylighting controls\nD) Installing MERV rated products",
    answer: "Different areas of the project will receive different levels of lighting throughout the\nday. To make sure all occupants have quality lighting, a zoned system that adjusts lighting levels\nbased on the quantity of daylight coming in will work best. People in darker areas would have\nmore artificial light, while those in the sunnier areas would have less.",
  },
  {
    id: 139,
    question: "A brand-new building is being constructed in Mexico City, a hot climate. The green building design includes a vegetative roof and an airtight envelope to reduce air changes per hour and increase building efficiency. What else will need to be considered due to this design?\n\nA) Advanced Energy Metering\nB) Site Assessment\nC) Reduced Parking footprint\nD) Bringing in additional fresh air for indoor air quality",
    answer: "A negative synergy with a tight building envelope is the air inside becomes stagnant.\nFresh air and increased ventilation need to be brought in to improve air quality. However, by\nincreasing ventilation more energy is needed.",
  },
  {
    id: 140,
    question: "For mechanically ventilated spaces, the entryway systems should ___________.\n\nA) Install permanent entryway systems at least 10 feet long in the primary direction of travel to capture dirt entering the building at regularly used entrances\nB) Comply with Chartered Institution of Building Services Engineers (CIBSE) Applications Manual AM10, March 2005\nC) Comply with CIBSE Applications Manual 13–2000, Mixed Mode Ventilation.\nD) Perform a building flush-out by supplying a total air volume of 14,000 cubic feet of outdoor air",
    answer: "Projects should install permanent entryway systems at least 10 feet (3 meters) long\nin the primary direction of travel to capture dirt and particulates entering the building at\nregularly used exterior entrances.",
  },
  {
    id: 141,
    question: "What are the requirements for Quality Views?\n\nA) Develop and implement an indoor air quality (IAQ) management plan for the construction and preoccupancy phases of the building\nB) Achieve maximum background noise levels from heating, ventilating, and air conditioning (HVAC) systems\nC) Achieve a direct line of sight to the outdoors via vision glazing for 75% of all regularly occupied floor area\nD) Provide manual or automatic (with manual override) glare-control devices for all regularly occupied spaces",
    answer: "Achieve a direct line of sight to the outdoors via vision glazing for 75% of all regularly\noccupied floor area. Direct line of sight is measured from 42” (seated height). The view must be\nof a clear, unobstructed image of the exterior.",
  },
  {
    id: 142,
    question: "What is the minimum required MERV rating for air filters under LEED’s Enhanced IAQ Strategies credit?\n\nA) MERV 10\nB) MERV 13\nC) MERV 8\nD) MERV 16",
    answer: "LEED v4 requires MERV 13 or higher for enhanced air filtration to remove finer\nparticulates. MERV 8 and 10 are insufficient, while MERV 16 is recommended for specialized\napplications but not required.",
  },
  {
    id: 143,
    question: "What is a requirement for Environmental Tobacco Smoke (ETS) control under LEED?\n\nA) Prohibit smoking within 10 feet of building entrances\nB) Require separate designated smoking areas indoors\nC) Allow smoking if separate ventilation systems are used\nD) Prohibit smoking within 25 feet of all entries and air intakes",
    answer: "LEED mandates a minimum 25-foot no-smoking perimeter. Other choices either\nreduce the distance, or  allow smoking indoors, which are not compliant.",
  },
  {
    id: 144,
    question: "Which standard is used to determine acceptable levels of indoor air pollutants?\n\nA) ASHRAE 62.1\nB) ASHRAE 55\nC) EPA Indoor Radon Guidance\nD) Green Seal GS-11",
    answer: "ASHRAE 62.1 outlines ventilation and contaminant levels for acceptable indoor air\nquality.",
  },
  {
    id: 145,
    question: "Which strategy directly supports EQ Credit: Daylight?\n\nA) Providing task lighting for all workstations\nB) Installing high-efficiency air filters\nC) Using glare-control devices\nD) Offering outdoor views",
    answer: "Glare-control devices like blinds support daylighting credit by improving visual\ncomfort and usability.",
  },
  {
    id: 146,
    question: "Which material should be avoided to meet low-emitting materials requirements?\n\nA) Green Seal–certified paint\nB) Composite wood with urea-formaldehyde\nC) Greenguard Gold–certified flooring\nD) Water-based adhesives",
    answer: "Urea-formaldehyde emits high levels of VOCs and should be avoided for\ncompliance.",
  },
  {
    id: 147,
    question: "Which approach improves acoustic performance in a multi-story building?\n\nA) Operable windows\nB) Open floorplans\nC) Sound-absorbing ceiling tiles\nD) Natural ventilation",
    answer: "Absorptive surfaces like acoustic tiles reduce noise and echo, supporting IEQ goals.",
  },
  {
    id: 148,
    question: "Which of the following best supports the intent of quality views?\n\nA) Obstructed city skyline through thick tinted glass\nB) Frosted windows with plant motifs\nC) Clear vision glazing with a direct line of sight to nature or open space\nD) Operable windows with blinds",
    answer: "Quality views require a direct, unobstructed line of sight to outdoors through vision\nglazing.",
  },
  {
    id: 149,
    question: "What is a consequence of under-ventilation in indoor spaces?\n\nA) Reduced glare\nB) Higher acoustic performance\nC) Accumulation of CO₂ and indoor pollutants\nD) Improved HVAC efficiency",
    answer: "Poor ventilation can lead to occupant discomfort, health risks, and decreased\nproductivity.",
  },
  {
    id: 150,
    question: "Which measure is part of Construction IAQ Management Plan: During Construction?\n\nA) Replacing filters post-construction\nB) Sealing ducts during construction\nC) Offering operable windows\nD) Conducting a building flush-out",
    answer: "Sealing ducts helps prevent debris from contaminating HVAC systems during\nconstruction.",
  },
  {
    id: 151,
    question: "Which IEQ strategy helps prevent tracking contaminants into a building?\n\nA) Energy modeling\nB) 10-foot entryway systems\nC) Dual plumbing systems\nD) Building flush-out",
    answer: "Permanent entryway systems (grilles, mats) reduce particulate transfer indoors.",
  },
  {
    id: 152,
    question: "Which of the following is required for thermal comfort compliance?\n\nA) ASHRAE 90.1\nB) ASHRAE 55\nC) ENERGY STAR\nD) SMACNA",
    answer: "ASHRAE 55 sets thermal comfort parameters for temperature, humidity, and air\nmovement.",
  },
  {
    id: 153,
    question: "What strategy helps meet EQ Credit: Interior Lighting – Lighting Quality?\n\nA) Installing only daylight sensors\nB) Avoiding glazing\nC) Providing individual lighting controls\nD) Using colored fluorescent lights",
    answer: "Lighting controls enhance occupant comfort and support task-based light\ncustomization.",
  },
  {
    id: 154,
    question: "During a LEED certification of a residential project, how are Innovation credits for innovative performance submitted?\n\nA) Using GBCI's website\nB) Using LEED Online\nC) Using USGBC's website\nD) Using the CIR process",
    answer: "LEED Innovation credits for innovative performance are submitted through LEED\nOnline, the official platform for managing LEED project documentation and certification.",
  },
  {
    id: 155,
    question: "Which of the followings statement is true with respect to a project anticipating to earn Innovation for exemplary performance for three different credits?\n\nA) A LEED AP will need to submit the credits for review\nB) The project team will need to submit fees for each of the credits\nC) The credits will be submitted for final review by the project administrator\nD) The credits are submitted using the CIR process",
    answer: "The credits will be submitted for final review by the project administrator- For the\nfinal review the project administrator is responsible for submitting all credits for review.",
  },
  {
    id: 156,
    question: "The number of Regional Priority credits specified by zip code is ___________ and the number of points for the Regional Priority section is ___________ .\n\nA) 6, 4\nB) 6, 3\nC) 6, 5\nD) 4, 4",
    answer: "The correct answer is six Regional Priority credits are specified by zip code, but a\nproject can earn up to four points in the Regional Priority section.",
  },
  {
    id: 157,
    question: "In which of the following scenario could a LEED project earn bonus points?\n\nA) The project exceeds the Minimum Program Requirements\nB) Prerequisites and a certain number of credits are earned\nC) Exemplary or innovative performance is achieved\nD) Two LEED APs work as principal participants on the project",
    answer: "Bonus points are awarded when project teams go above and beyond the\nrequirements of a credit or show innovation in performance.  Extra bonus points are not\nawarded for having 2 or more LEED APs work as principal participants on a project.  You are\nexpected to complete all prerequisites and a certain number of credits without any additional\npoints being awarded.  MPRs or minimum project requirements are not optional and do not earn\npoints.",
  },
  {
    id: 158,
    question: "If a commercial building project is targeting points for innovative performance, how could it achieve the desired points?\n\nA) Implementing a strategy not addressed by the LEED rating system\nB) Meeting the requirements of a LEED credit\nC) Addressing geographically specific environmental priorities\nD) Exceeding the requirements of a LEED credit",
    answer: "Implementing a strategy not addressed by the LEED rating system- LEED awards\nInnovation points in two ways - exemplary performance and innovative performance. Innovative\nperformance occurs when the project team does something not addressed by the LEED rating\nsystem the project is certifying under. An example might be implementing an onsite composting\nsystem.",
  },
  {
    id: 159,
    question: "Select one among the following statements that is NOT true with respect to Innovation credits for exemplary performance?\n\nA) One point is awarded for each Innovation in Design credit for exemplary performance achieved\nB) Exemplary performance is available to all LEED credits\nC) They are generally awarded for doubling the credit requirements and/or achieving the next incremental percentage threshold\nD) There are limits as to how many exemplary performance points can be awarded",
    answer: "Exemplary performance is available to all LEED credits- Not all LEED credits have an\nexemplary performance option. Brownfield redevelopment is an example of a credit that does\nnot. Project teams either redevelop the brownfield, or they don't. LEED doesn't allow\nremediating 50% of a brownfield and leaving the rest of the site contaminated, and awarding\nexemplary performance if the project team remediates 100% of the site. No, the credit requires\nremediating the entire site. Therefore there is no exemplary performance.",
  },
  {
    id: 160,
    question: "Select a strategy which could be eligible for earning Innovation in Design (IN) credit for innovative performance?\n\nA) Achieving the next incremental threshold of a credit's requirements\nB) Doubling a credit requirement's threshold of achievement\nC) Providing an educational program on the environmental and human health benefits of a green building's practices\nD) Addressing a geographically specific environmental priority for an existing LEED credit",
    answer: "Providing an educational program on the environmental and human health benefits\nof a green building's practices- A green teaching program is one of the more common innovative\nstrategies used on projects.",
  },
  {
    id: 161,
    question: "A LEED project implements a recycling program that would allow the community residents to drop electronic gadgets and computer peripherals at the project site. Under which LEED credit category could the project earn points in this scenario?\n\nA) Sustainable Sites\nB) Innovation\nC) Materials and Resources\nD) Indoor Environmental Quality\nE) Energy and Atmosphere",
    answer: "This initiative qualifies under Innovation because it introduces a quantifiable\nenvironmental benefit beyond standard LEED requirements. Establishing a community-focused\nelectronic recycling program demonstrates creative problem-solving and contributes to\nsustainability efforts, making it eligible for Innovation credit.",
  },
  {
    id: 162,
    question: "What are the primary characteristics of a Green Education program to claim points under Innovation Credits? (Select 2)\n\nA) Comprehensive\nB) Rare\nC) Unique\nD) Quantifiable",
    answer: "A Green Education program must be well-rounded, covering various sustainability\ntopics (comprehensive), and must have measurable outcomes to demonstrate its impact\n(quantifiable) in order to earn Innovation credits.",
  },
  {
    id: 163,
    question: "Which of the following statement is true with respect to regional priority credits (RPCs)?\n\nA) RPCs are always awarded for reducing automobile use\nB) RPCs are awarded for using local green power\nC) RPCs are not new credits; they are 'bonus points'\nD) RPCs are awarded for locating the project in urban areas",
    answer: "Regional Priority Credits are bonus points for encouraging teams to attempt LEED\ncredits that address specific environmental priorities in the project's region. Each zip code in\nthe U.S. has 6 LEED credits that are extra important to that zip code. A project that achieves one\nof those credits earns a bonus point, up to a maximum of 4. Here is an example, in Georgia zip\ncode 30002, saving water is important, because Georgia has had a lot of droughts lately.",
  },
  {
    id: 164,
    question: "A new method to avoid heat island is discovered by a project team.  How could this new method be rewarded in a LEED certification process?\n\nA) Heat Island Reduction is covered by LEED, so no additional points would be given\nB) An innovative performance point would be awarded\nC) An extra Heat Island Reduction point would be awarded\nD) An exemplary performance point would be awarded",
    answer: "Heat Island Reduction is covered by LEED, so no additional points would be given-\nInnovative performance as part of the Innovation in Design or Operations category is meant for\ngreen building categories not specifically addressed by LEED. Innovation credits are not\nawarded for the use of a particular product or design strategy if the technology aids in the\nachievement of an existing LEED credit.\nUSGBC/GBCI uses the CIR process for cases like this. A CIR could be submitted that specifies\nan alternate way to earn the Heat Island credit. However, only the Heat Island credit would be\nearned, not an ID point or extra points.",
  },
  {
    id: 165,
    question: "Which of the following are not required to be identified in writing to achieve an Innovation (IN) credit for innovative performance?\n\nA) The intent of the proposed credit\nB) Regional variations for the credit\nC) The proposed requirements for compliance\nD) The strategies used to meet the requirements",
    answer: "While regional variations are important in LEED, they are not a required part of the\nsubmittal process for an Innovation (IN) credit. Instead, an IN credit submission must clearly\ndefine the intent, compliance requirements, and strategies used to meet the credit.",
  },
  {
    id: 166,
    question: "Which of the following statement is true regarding a project which claims to earn Innovation in Design (IN) credit for a composting program?\n\nA) A LEED AP would be required to design a composting management plan in order to meet the IN credit requirements\nB) Composting 100% of a project's organic waste can earn the project exemplary performance\nC) LEED would reject any IN credit submission for a composting program unless it was a Regional Priority\nD) The IN point can only be earned if all occupants of the building are allowed to participate in the program\nE) If Project ABC earns an IN credit for implementing a composting program then Project XYZ will also earn the credit",
    answer: "The IN point can only be earned if all occupants of the building are allowed to\nparticipate in the program- The 3 basic criteria for achieving an IN credit for a category not found\nin the LEED rating system is:\n• Quantitative. This means the concept must have measurable/quantifiable\nenvironmental benefits. Establish a baseline and compare it with the final outcome to\ndetermine the improvement. How much environmental benefit did the strategy achieve?\n• Comprehensive. The process or specification must be comprehensive. For example, if a\nnew material could be used in every floor of a building, the project team can't use it in\njust one floor. A process that only addresses a part of the project isn't considered\ncomprehensive and does not meet the credit requirements.\n• Transferrable. The concept must be able to be used on other projects by other project\nteams. It can't be a concept that only applies to a unique aspect of one project.\nThe IN point for a composting program would only be allowed if all building occupants would\nhave access to the program. For example, you couldn't say 'we're limiting this program to the\noccupants on floors 1-5 but not 6-10 because we don't have enough space for all that compost.",
  },
  {
    id: 167,
    question: "If a project team achieves 80% Indoor Water use reduction in a commercial building project, what is true regarding this feature?\n\nA) The project team must verify that all flush fixtures in the office building are low-flow\nB) The project will earn a Regional Priority credit\nC) The project will earn an exemplary performance point under Innovation\nD) All of the flow and flush fixtures in the building must be WaterSense labeled in order for the project to be eligible for LEED certification",
    answer: "LEED requires a baseline indoor water use reduction for buildings of 20%. An 80%\nreduction would qualify the project for an exemplary performance point under Innovation.",
  },
  {
    id: 168,
    question: "What review practice identifies design alternatives that reduce costs while yielding higher performance?\n\nA) Value engineering\nB) Life cycle assessment\nC) Environmentally responsive design\nD) Life cycle costing",
    answer: "Value engineering (VE) is review process that identifies and selects the lowest life\ncycle cost options in design, materials and processes that achieves the desired level of\nperformance, reliability and customer satisfaction.\nUSGBC has redefined value engineering to mean reducing costs while improving performance.\nIn conventional building many building features are value engineered (VEd) out to cut the\nbudget. Because of the integrated process in green buildings, VEing out a feature often messes\nup the performance of the system as a whole. For example, if a building owner decides to take\nout better quality and more costly insulation, the building's utility bills will most likely go up and\nthe HVAC system could be undersized.",
  },
  {
    id: 169,
    question: "A LEED AP on a project works exclusively on the HVAC system and does not serve as a principal participant. What statement is true regarding this scenario?\n\nA) The project would earn an Energy and Atmosphere credit\nB) The project would earn a Regional Priority credit\nC) The project would earn an Innovation credit\nD) No Innovation credit would be earned for having the LEED AP work on the project",
    answer: "The purpose of having a LEED AP on the project is to work on sustainable design and\nsynergies and streamlining the process. Working in isolation - which is not part of the integrated\nprocess - does not meet the Innovation credit requirements. For example, if your project has a\nLEED AP that comes in and sweeps the floors of the construction site for 20 minutes a day\nduring construction but doesn't participate in any other way, that doesn't meet the intent of the\ncredit. The spirit of the credit is to have a LEED AP work in a significant role. It is possible to\nthwart the system and put in a LEED AP who never worked at all on the project, or who sat in on\nonly one conference call. It's also possible to earn a LEED plaque by submitting a non-existent\nbuilding and phony documentation. That isn't the spirit of LEED or of this credit, which is what\nthe question is pointing out.",
  },
  {
    id: 170,
    question: "How would a project team member determine if a credit has Regional Priority?\n\nA) Submit a Credit Interpretation Ruling (CIR)\nB) Visit the USGBC website\nC) Check the appropriate LEED reference guide\nD) Look at the LEED credit checklist",
    answer: "Regional Priority credits are listed in an Excel spreadsheet and are available from\nUSGBC's website.\nDo not confuse the following terms:\nRegional Priority Credits - these are bonus points for encouraging teams to attempt LEED\ncredits that address specific environmental priorities in the project's region. Each zip code in\nthe U.S. has 6 LEED credits that are extra important to that zip code. A project that achieves one\nof those credits earns a bonus point, up to a maximum of 4. Here is an example. In Georgia zip\ncode 30002 saving water is important, because Georgia has had a lot of droughts lately.\nRegional Materials - building materials or products that have been extracted, harvested or\nrecovered, as well as manufactured, within 500 miles of the project site.\nRegional Variations - These are only found in reference guides and are specific to each credit. A\nregional variation 'outlines concerns specific to the geographic location of the building' . For\nexample, in some areas there aren't great recycling programs, or they may be non-existent. In\nregard to construction waste management the regional variation states 'hey, check your local\nrecycling program before you get too deep into this credit because if you can't recycle anything\nyour chances of earning the credit go down' .",
  },
  {
    id: 171,
    question: "In which stage should Innovative techniques be determined in a LEED Project?\n\nA) During the planning process\nB) When products are ordered\nC) Throughout the construction process as new ideas arise\nD) After the design phase is complete",
    answer: "The point here is that ideas and changes should occur in the design phase when they\nare least costly. Making a change during the construction phase can result in cost overruns,\nschedule overruns, and negative impacts to the synergies of the green building goals. Spend\nmore time on design, and the construction will cost less.",
  },
  {
    id: 172,
    question: "A Core and Shell project in Washington DC is pursuing Regional Priority credits and is searching the USGBC database to explore the 6 available credits to choose 4 credits. Which RP group should the project download?\n\nA) RP Credits applicable for BD+C Projects\nB) RP Credits applicable for ID+C Projects\nC) RP Credits applicable for O+M Projects\nD) RP Credits applicable for Core and Shell Project Types\nE) RP Credits applicable for New Construction",
    answer: "RP credits are organized by project types (NC, Core and Shell, Schools, Retail,\nWarehouse, etc)\nEach LEED project type have different impacts and hence each rating system has its own RP\ncredits specific for a zip code or pin code.",
  },
  {
    id: 173,
    question: "What options within LEED credits address different geographic and climatic regions while providing solutions to challenges faced by projects at a regional level?\n\nA) Alternative Compliance Paths (ACPs)\nB) Innovation credits\nC) Integrative Process\nD) Regional priority credits\nE) Minimum program requirements (MPRs)\nF) CIRs",
    answer: "ACPs address different geographic and climactic regions while providing solutions to\nchallenges faced by projects at a regional level. Global Alternative Compliance Paths are\navailable to international projects to assist them in meeting LEED requirements.",
  },
  {
    id: 174,
    question: "Select the concerned people who are responsible for identifying Regional Priority credits for LEED Projects? (Select 2)\n\nA) Volunteers from LEED International Roundtable\nB) Volunteers from USGBC Local Chapters\nC) LEED TAGs\nD) USGBC member companies\nE) LEED Accredited Professionals\nF) LEED Green Associates",
    answer: "Volunteers from USGBC chapters and the LEED International Roundtable have\nidentified distinct environmental priorities within their areas and the credits that address those\nissues.",
  },
  {
    id: 175,
    question: "A project team member is very active in his community. He is working with the owner to devise a program that fosters the growth of green buildings by showcasing the project building as an example. Which of the following instructional initiatives would satisfy the requirements of an education program for innovation for IN Credit Innovation? (Select 2)\n\nA) An educational webinar recorded on a CD and distributed to all building visitors\nB) A comprehensive signage program throughout the project to educate occupants and visitors about the benefits of sustainable buildings\nC) A press release at project completion announcing the project certification\nD) Weekly guided tours on sustainability and building green using the project as an example",
    answer: "For an education program, at least 2 initiatives must be included and must be\nongoing.",
  },
  {
    id: 176,
    question: "Which of the following is a valid strategy to earn an Innovation credit?\n\nA) Submitting a CIR for an existing prerequisite\nB) Developing a green education program for building users\nC) Meeting all LEED prerequisites\nD) Installing ENERGY STAR appliances",
    answer: "A green education program that teaches building occupants about sustainability\nqualifies as an Innovation strategy. ENERGY STAR and prerequisites are standard, not\ninnovative.",
  },
  {
    id: 177,
    question: "Which criteria must an innovative performance strategy meet? (Choose 2)\n\nA) Must be applicable only to this project\nB) Must be quantifiable\nC) Must have regional priority\nD) Must be transferable to other projects",
    answer: "Innovation strategies should be both measurable and applicable to other projects\n(not project-specific or dependent on region).",
  },
  {
    id: 178,
    question: "Which is an example of exemplary performance?\n\nA) Diverting 95% of construction waste\nB) Creating a new stormwater treatment method\nC) Educating students about composting\nD) Using only low-VOC materials",
    answer: "Exemplary performance means exceeding the threshold of an existing credit. 95%\nwaste diversion surpasses the credit's typical requirement.",
  },
  {
    id: 179,
    question: "Which of the following would NOT qualify for Innovation in Design credit?\n\nA) Achieving 100% daylight autonomy\nB) Achieving LEED Zero certification\nC) Doubling the threshold of a LEED credit\nD) Installing bike racks near the entrance",
    answer: "Bike racks are part of the standard Location & Transportation credit. It’s not\ninnovative unless it's part of a unique bike program.",
  },
  {
    id: 180,
    question: "A LEED AP is working on the project. How can this be used for an Innovation credit?\n\nA) If the AP works on HVAC systems only\nB) If the AP is a principal participant in project coordination\nC) If the AP attends one project meeting\nD) If the AP signs the LEED application",
    answer: "A LEED AP must have a major, integrated role in the project to qualify for the\nInnovation point.",
  },
  {
    id: 181,
    question: "What is a key requirement for documenting an Innovation credit proposal?\n\nA) Regional justification\nB) CIR number\nC) Intent, proposed requirements, and strategies\nD) Manufacturer warranty",
    answer: "The Innovation submission must clearly state the intent, how it meets requirements,\nand how it will be achieved.",
  },
  {
    id: 182,
    question: "Which of these is an example of a non-credit strategy that could earn Innovation credit?\n\nA) Using FSC-certified wood\nB) On-site community garden used by occupants\nC) Diverting 50% construction waste\nD) Daylight modelling",
    answer: "A community garden that enhances health and engagement can qualify under\nInnovation if it's not otherwise addressed.",
  },
  {
    id: 183,
    question: "What distinguishes exemplary performance from innovative performance?\n\nA) Exemplary involves new technologies\nB) Innovative performance exceeds existing thresholds\nC) Exemplary performance relates to existing credits\nD) Innovative performance relates only to regional issues",
    answer: "Exemplary performance enhances existing LEED credits, while innovative\nperformance introduces new practices.",
  },
  {
    id: 184,
    question: "Which of the following would most likely qualify under LEED Innovation credit for occupant engagement?\n\nA) Providing flyers about waste management\nB) Interactive digital dashboard showing real-time energy use\nC) Hiring a LEED AP\nD) Offering discounts on parking",
    answer: "A digital dashboard actively engages occupants with energy and sustainability\nmetrics — a strong innovation strategy.",
  },
  {
    id: 185,
    question: "What is the maximum number of Innovation points a project can typically earn in LEED BD+C v4?\n\nA) 3\nB) 6\nC) 4\nD) Unlimited",
    answer: "LEED BD+C allows up to 6 points total in the Innovation category, including\nexemplary and innovative performance.",
  },
  {
    id: 186,
    question: "How many Regional Priority credits are assigned per zip code?\n\nA) 2\nB) 4\nC) 6\nD) 8",
    answer: "Each zip code has 6 predefined RP credits, but a project can only earn up to 4 bonus\npoints for achieving them.",
  },
  {
    id: 187,
    question: "How are Regional Priority credits selected?\n\nA) By project team\nB) Based on local ordinances\nC) By USGBC based on local environmental priorities\nD) Randomly assigned",
    answer: "USGBC selects RP credits that reflect key environmental issues in that region, such\nas drought or air pollution.",
  },
  {
    id: 188,
    question: "Which of the following is an example of a Regional Priority credit in a drought-prone area?\n\nA) Heat Island Reduction\nB) Outdoor Water Use Reduction\nC) Green Vehicles\nD) Interior Lighting",
    answer: "Water conservation is a common RP issue in areas like California or the Southwest.",
  },
  {
    id: 189,
    question: "Where can teams find their project's Regional Priority credits?\n\nA) The LEED reference guide\nB) CIR database\nC) LEED Online or USGBC’s RP lookup tool\nD) ENERGY STAR Portfolio Manager",
    answer: "USGBC provides a searchable tool for RP credits based on ZIP code.",
  },
  {
    id: 190,
    question: "What happens if a project earns a regular credit that is also an RP credit?\n\nA) The project earns 2 points for the same credit\nB) The project earns 1 RP bonus point\nC) The project earns no extra points\nD) It automatically qualifies for Innovation",
    answer: "RP credits offer bonus points for achieving credits important in that region — but only\nif the base credit is earned.",
  },
  {
    id: 191,
    question: "Which of these would NOT be influenced by regional concerns?\n\nA) Rainwater management\nB) Enhanced commissioning\nC) Outdoor water use\nD) Stormwater management",
    answer: "Enhanced commissioning is generally valuable everywhere, but RP credits target\nlocal issues like water or site ecology.",
  },
  {
    id: 192,
    question: "How many RP bonus points can a project earn in total?\n\nA) 3\nB) 6\nC) 4\nD) Unlimited",
    answer: "A project can earn a maximum of 4 Regional Priority points, even if more RP credits\napply.",
  },
  {
    id: 193,
    question: "Which factor determines whether a credit counts toward RP points?\n\nA) The type of project\nB) The project's location by ZIP code\nC) Whether it has an HPD\nD) If the team submits a CIR",
    answer: "RP credits are linked directly to the ZIP code of the project site.",
  },
  {
    id: 194,
    question: "If a project earns 3 Regional Priority points and 2 Innovation credits, how many total bonus points are awarded?\n\nA) 3\nB) 4\nC) 5\nD) 6",
    answer: "These bonus points are cumulative — 3 RP + 2 IN = 5 bonus points.",
  },
  {
    id: 195,
    question: "Which credit is LEAST likely to be an RP credit in a coastal flood-prone region?\n\nA) Site Assessment\nB) Rainwater Management\nC) Outdoor Water Use Reduction\nD) Enhanced Refrigerant Management",
    answer: "Refrigerant management isn’t typically tied to regional environmental risks like\nflooding or drought.",
  },
  {
    id: 196,
    question: "What represents precedent setting rulings on formal inquiries submitted by LEED Project Teams that can be applied to multiple projects?\n\nA) LEED Prerequisites\nB) LEED Interpretations\nC) LEED Credits\nD) Credit Interpretation Rulings (CIRs)",
    answer: "LEED Interpretations are precedent setting rulings reviewed by USGBC on formal\ninquiries submitted by LEED Project Teams that can be applied to multiple projects.",
  },
  {
    id: 197,
    question: "LEED Technical Advisory Groups (TAGs) may rule on what topic?\n\nA) Credit Interpretation Requests (CIRs)\nB) Waiving certification fees\nC) Credit appeals\nD) Completed LEED Project Applications",
    answer: "LEED Technical Advisory Groups are specialists that rule on CIRs. All other answer\nchoices are reviewed by GBCI Project Review Team.",
  },
  {
    id: 198,
    question: "Which of the following is not a LEED Minimum Program Requirement?\n\nA) Permanent building/space\nB) Reasonable LEED Boundary\nC) Must commit to sharing whole-building energy and water usage data\nD) Minimum floor area",
    answer: "This was one of the MPR #6 from previous version of LEED. This is no longer a MPR\nunder LEED v4 but the requirements like energy and water reporting are now prerequisites in the\nLEED v4 rating system.\nThe Minimum Program Requirements (MPRs) are the minimum characteristics or conditions\nthat make a project appropriate to pursue LEED Certification. There are three MPRs under LEED\nv4. Under previous version of LEED, there were seven.\nThe three MPRs under LEED v4 are:\n• Must be in a permanent location on existing land\n• Must use reasonable LEED Boundaries\n• Must comply with project size requirements",
  },
  {
    id: 199,
    question: "Which statement is true regarding the property boundary and the LEED Project Boundary?\n\nA) The property boundary is the portion of the site submitted for LEED while the LEED project boundary marks where the LEED project ends\nB) They can be the same, but the property boundary includes only the area submitted for LEED\nC) The definitions are the same\nD) The property boundary is the total area within the legal property boundaries of a site while the LEED project boundary is the portion of the site submitted for LEED",
    answer: "The property boundary is the total area within the legal property boundaries of a site\nwhile the LEED Project Boundary is the portion of the site submitted for LEED Certification. For\nsingle building developments, this is the entire project scope and is generally limited to the site\nboundary. For multiple building developments, the LEED Project Boundary may be a portion of\nthe development as determined by the project team.",
  },
  {
    id: 200,
    question: "Which of the following variables affect LEED Certification cost? (Choose 3)\n\nA) Project's rating system\nB) Project's size\nC) Project Occupancy\nD) Substantial completion of the project\nE) Time when the project team submits documentation for review in LEED Online",
    answer: "The certification fee is based on your project's rating system and size; it is calculated\nand paid when the project team submits documentation for review in LEED Online.\nRegistration and certification fees are subject to change and are calculated on the dates of\nregistration and certification submission.\nYour registration or certification cost also depends on USGBC membership. Either the project\nowner or the project administrator, who ever registers the project can take advantage of their\nUSGBC membership to get discount (Silver and up members get discounts). Organizational\nmembers (lowest tier), and non-members don't get discounts on registration or certification\nfees.",
  },
  {
    id: 201,
    question: "A project pursuing split review process for LEED Certification receives notification from GBCI when the preliminary review is complete for design submittal. The review consists of clarifications and technical advice on a few design credits. Which of the following should the project team or LEED Administrator do?\n\nA) The project team should respond to the technical advice and clarification after project completion\nB) The project team should respond to the technical advice and clarification through an email\nC) The project team should respond to the technical advice and clarification through LEED Online and resubmit credits if required\nD) The project team should update the narrative of the credit and resubmit it for another design review\nE) The project does not have to do anything",
    answer: "When GBCI review team responds to a credit/prerequisite, the review will contain\ncomments, clarifications and technical advice. Technical advice includes things that project\nteam needs to do in addition to what was already submitted.",
  },
  {
    id: 202,
    question: "How is the LEED Boundary determined for multi-building development especially when each building in the property will be a separate LEED Project?\n\nA) The project team divides the land equally among the LEED Projects\nB) The project team should determine the LEED Boundary for each LEED Project\nC) The project team submits a CIR\nD) The project team contacts LEED Technical Resources\nE) The project team uses the same boundary for all of the LEED Projects",
    answer: "The LEED Boundary is the portion of the project site submitted for LEED Certification.\nFor single-building developments, this is the entire project scope and is generally limited to the\nsite boundary. For multiple building developments, the LEED Project Boundary may be a portion\nof the development as determined by the project team.",
  },
  {
    id: 203,
    question: "The LEED Reviewer's response from a preliminary review indicates a project will be one point short of LEED Platinum. What should the project team do if they still want to pursue LEED Platinum?\n\nA) Exclude 10% of the gross floor area to try to improve the project's energy performance\nB) Install extra bicycle racks to earn exemplary performance for LT Credit Bicycle Facilities\nC) See if the project can be certified under a different rating system\nD) Submit new or revised documentation for credits that were denied or require more information, or attempt additional credits before submitting the final review",
    answer: "The team can accept the preliminary review results as final if they are satisfied, or\nsubmit new or revised documentation, or attempt additional credits before submitting the\nproject for a final review.",
  },
  {
    id: 204,
    question: "A project is pursuing a split review process for LEED Certification. The team has received GBCI Review for design credits and has started construction. The main person managing LEED Documentation gets pulled into another project and is unable to complete the construction documentation submission. How long can the project team wait to submit the construction phase review?\n\nA) No later than twelve months after the project is substantially completed\nB) No later than twenty-four months after the project is substantially completed\nC) No later than six months after the project is substantially completed\nD) No later than six months after any new version of LEED is released\nE) No later than partial project occupancy\nF) The project team may decide to submit documentation at its own discretion as long as it pays the applicable certification fees",
    answer: "This usually happens if projects experiences delay midway a review and wants to\nsubmit the construction credit after construction. It's possible! Projects may wait to submit the\nconstruction phase review no later than two years after the project is substantially completed.\nThis is the date on which the building receives a certificate of occupancy or similar official\nindication that it is fit and ready for use.",
  },
  {
    id: 205,
    question: "Which of the following elements of the LEED v4 Development Cycle is utilized for streamlining the approach to unique needs, constraints, and opportunities of different project types?\n\nA) Recertification\nB) LEED Online\nC) Documentation\nD) Adaptations\nE) Interpretations\nF) LEED Technical Advisory Group (TAG)",
    answer: "LEED v4 represents one rating system which actually supports twenty one different\nbuilding types, making LEED more appropriate for more projects. By recognizing the unique\nneeds of specific space types, LEED removes barriers, moving us closer to market\ntransformation through project adaptations.\nEach of these market sectors have unique needs and adaptations to the rating systems allows\nLEED to appropriately address those needs. The goal was not to make LEED easier for new\nmarket types but to take into consideration the unique needs and challenges.",
  },
  {
    id: 206,
    question: "Which of the following fees is only applicable for LEED Core and Shell Projects?\n\nA) CIR fees\nB) Design Review Fees\nC) Construction Review Fees\nD) Precertification Fees\nE) Registration Fees\nF) Appeal Fees\nG) Re-certification fees",
    answer: "All other fees mentioned as answer choices are applicable for all projects except\nprecertification fees (Core and Shell Projects) and recertification fees (O+M Projects).\nLEED Precertification is a unique aspect of LEED for Core and Shell program that projects may\npursue but are not required to at their option. Recertification fees is applicable for LEED O+M\nProjects.",
  },
  {
    id: 207,
    question: "The project team for a mixed use project located in Washington D.C. has more than 50% of its space for retail and a remaining 40% or less for office space. How should the project team decide which rating system to use?\n\nA) The project should choose BD+C: Retail since that occupies the majority\nB) The project should choose office space since that occupies 40%\nC) The project should choose the rating system that will result in the lowest certification costs\nD) The project should submit a CIR\nE) The project should use the 40/60 rule to decide on a rating system",
    answer: "LEED Projects have a 40/60 rule to help project teams decide on a rating system:\nIf a particular rating system is appropriate for 40% or less of a LEED project building or space,\nthen that rating system should not be used.\nIf a particular rating system is appropriate for 60% or more of a LEED project building or space,\nthen that rating system should be used.\nProject teams with buildings and spaces that do not fall into the scenarios described in the\nabove two categories must independently assess their situation and decide which rating system\nis most applicable.",
  },
  {
    id: 208,
    question: "After careful research, a project team identified two innovative ideas for successful innovation credits that were implemented in past LEED Projects and awarded innovative credits. Which of the following actions should the project team take for successful implementation of the innovative ideas?\n\nA) Contact the LEED Project to learn more on implementing them\nB) Seek formal pre-approval from USGBC by submitting a CIR\nC) Implement the innovative ideas and document them just like other credits\nD) Review the LEED Reference Guide\nE) Wait until the project is complete to document the innovation credit and submit the documentation via LEED Online",
    answer: "Innovation credit awarded for a project today does not imply automatic approval for\nsimilar strategies in the future. A team should seek formal pre-approval by submitting a project\ncredit interpretation request (CIR).",
  },
  {
    id: 209,
    question: "A project team is evaluating different project locations and sites for a potential LEED ND Project. Which of the following must be true in order for the site to qualify for LEED Certification under the LEED ND Rating System? (Choose 2)\n\nA) The site should have at least two habitable buildings\nB) The site should have at least ten habitable buildings\nC) The site should be no larger than 1500 acres\nD) The site should be at least 1500 acres\nE) The site should be at least 100 acres",
    answer: "LEED for ND: Should have at least two habitable buildings and it should be no larger\nthan 1500 acres.\nThe third MPR is to do with project size requirements:\nLEED BD+C: minimum1,000 square feet of gross floor area\nLEED O+M: minimum1,000 square feet of gross floor area\nLEED ID+C: minimum 250 square feet of gross floor area\nLEED for Homes: defined as a “dwelling unit” by all applicable codes",
  },
  {
    id: 210,
    question: "The project team for a potential LEED Project in Phoenix, Arizona submits a summary of early design stage submittal materials for GBCI review to pursue LEED Pre-certification. Which of the following statements must be true of the project?\n\nA) The project must be registered under Core and Shell\nB) The project must be registered under New Construction\nC) The project can only apply for precertification after the completion of detailed design documents\nD) The project can only apply for precertification after the completion construction",
    answer: "LEED Pre-certification is a unique aspect of LEED for Core and Shell program that\nprojects may pursue (Not Required) at their option. Pre-certification is formal recognition by\nGBCI given to a candidate project for which the owner/developer has established the goal of\ndeveloping a LEED Certified Building.",
  },
  {
    id: 211,
    question: "Which of the following is true about Credit Interpretation Requests (CIRs)?\n\nA) Product vendors can access all CIRs to meet any updated credit requirements.\nB) Potential LEED Projects can access all CIRS and submit new ones\nC) Only LEED Projects can access CIRS\nD) USGBC company members, LEED registered project team members, and workshop attendees have access to view CIRs\nE) CIRs can only be submitted during the construction phase of a project.",
    answer: "USGBC company members, LEED registered project team members, and workshop\nattendees have access to view CIRs.",
  },
  {
    id: 212,
    question: "Which of the following special considerations would be part of the LEED Project Scope? (Choose 2)\n\nA) A shared facility that may be used by the project occupants\nB) Bicycle network and green vehicles\nC) Underground parking\nD) An offsite facility or amenity\nE) Energy modelling of energy and water systems",
    answer: "Shared facilities or facilities outside the LEED Project Boundary are special\nconsiderations. All other answer choices fall under normal scope or LEED Project Boundary.",
  },
  {
    id: 213,
    question: "A project in Raleigh, North Carolina was originally registered under BD+C: New Construction. Later during the predesign stage, the owner finds three tenants to occupy the building space upon completion and hence wants to change the rating system to Core and Shell. Which action should be taken by the project team?\n\nA) Submit the issue via the feedback button within leedonline.com\nB) Submit a project CIR\nC) Submit a LEED Interpretation\nD) Contact LEED Technical Customer Service",
    answer: "Contact LEED Technical Customer Service: this path is meant to provide assistance\nwith existing LEED Guidance or Processes.",
  },
  {
    id: 214,
    question: "A new construction project was registered in December of 2013. In May 2014, USGBC published addenda for a credit the project team is pursuing. What statements are true regarding this project? (Choose 2)\n\nA) The project team must follow any addenda published prior to December 2013\nB) Submit a CIR for clarification\nC) The project team must follow any addenda published in May 2014\nD) The project team can choose to follow any addenda published after May 2014\nE) The project team can choose to follow any addenda published prior to December 2013",
    answer: "All LEED Projects must follow Addenda published prior to their project's registration\ndate. Addenda's can be located on USGBC website. It's also recommended that project teams\nalso follow Addenda published after their registration date but it's up to the project team. In this\nparticular question, the project must follow addenda prior to December 2013 (project\nregistration date) and may choose to follow any addenda released after the project is registered.",
  },
  {
    id: 215,
    question: "What will have to be included in the project work if the project is to be considered a major renovation?\n\nA) Major HVAC renovation\nB) Installation of a new irrigation system\nC) Toilet replacements\nD) Carpet and flooring upgrades",
    answer: "Major HVAC renovation. A major renovation usually includes big ticket items and/or\nthat require building occupants to be temporarily relocated such as: Envelope upgrades,\nWindows, and Major HVAC renovation.\nBased on the scope of renovation, a project team may choose the right LEED rating system\nwhen registering the project. LEED New Construction is apt for Major renovation projects. LEED\nExisting Buildings: O+M is best for building operation upgrades, minor facility alterations. LEED\nfor Commercial interior or CI or ID+C is best for interior finish outs.",
  },
  {
    id: 216,
    question: "LEED Online can be used for all of the following except:\n\nA) Accessing project scorecard\nB) Accessing online reference guides\nC) Submit technical inquiries regarding LEED Credits\nD) Document compliance with LEED Credit Requirements",
    answer: "Accessing online reference guides. Reference guides are not available in LEED\nOnline Portal. Online web access to LEED Reference Guides may be purchased separately.",
  },
  {
    id: 217,
    question: "A member company wants to display its USGBC member logo. What would be an appropriate use for the USGBC member logo?\n\nA) On the company's project site to show endorsement\nB) On a company's product to show product endorsement\nC) On any partner website of the member company\nD) On company letterhead",
    answer: "The USGBC member logo is intended to indicate a company's membership status,\nnot to imply endorsement of projects or products. Using it on company letterhead is an\nappropriate and approved application.",
  },
  {
    id: 218,
    question: "Performance periods are part of which LEED Rating System?\n\nA) LEED O+M\nB) LEED for Schools\nC) LEED for Core & Shell\nD) LEED for New Construction",
    answer: "LEED O+M projects have a performance period requirement where various building\nsystems are measured over time such as water usage and energy usage.\nNOTE:\nThe intent of this question bank is to help you familiarize yourself with the types of questions\ntypically asked in the LEED Green Associate Exam. While every effort has been made to ensure\naccuracy and clarity, there is always a possibility of human error . If you come across any\ninformation that seems contradictory, please refer to the LEED Reference Guide — it remains the\nmost authoritative source.\nAll the best for your exam!\nIf you have any doubts or need clarification, feel free to reach out:\nssoommen@andrew.cmu.edu",
  },
];
