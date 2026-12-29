export type DestinationRegion = "Domestic" | "International";

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: DestinationRegion;
  shortDescription: string;
  overview: string;
  image: string;
  alt: string;
  bestSeason: string;
  idealDuration: string;
  highlights: string[];
  featuredOrder?: number;
}

export type PackageCategory =
  | "Family Tour Packages"
  | "Honeymoon Packages"
  | "Adventure Tours"
  | "Weekend Getaways"
  | "Group Tours"
  | "Domestic Holidays"
  | "International Holidays";

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: string;
  categories: PackageCategory[];
  /** Leave null/undefined unless verified client pricing is supplied. Never invent prices. */
  startingPrice?: string | null;
  shortDescription: string;
  overview: string;
  image: string;
  alt: string;
  highlights: string[];
  inclusions: string[];
  badge?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "map"
    | "globe"
    | "users"
    | "heart"
    | "mountain"
    | "compass"
    | "sparkles"
    | "building"
    | "car"
    | "headset";
  image: string;
  alt: string;
}

export type GalleryCategory =
  | "All"
  | "Mountains"
  | "Beaches"
  | "Landscapes"
  | "International"
  | "Adventure"
  | "Culture";

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export interface TestimonialPlaceholder {
  id: string;
  slotLabel: string;
  travelerRole: string;
  tripType: string;
  quote: string;
}

export const HERO_SLIDES = [
  {
    id: "himalayas",
    image: "/images/hero/hero-himalayas.jpg",
    alt: "Serene sunrise over snow-capped Himalayan mountains reflecting in Dal Lake, Kashmir",
    caption: "Kashmir & The Himalayas",
    subCaption: "Houseboats, Alpine Valleys & Timeless Peaks",
  },
  {
    id: "maldives",
    image: "/images/hero/hero-maldives.jpg",
    alt: "Crystal turquoise lagoon and luxury overwater villas in the Maldives at golden hour",
    caption: "Maldives & Island Escapes",
    subCaption: "Turquoise Lagoons, Overwater Serenity & Golden Sunsets",
  },
  {
    id: "darjeeling",
    image: "/images/hero/hero-darjeeling.jpg",
    alt: "Emerald rolling tea plantations in Darjeeling facing snow-covered Kanchenjunga at sunrise",
    caption: "Darjeeling & The Eastern Himalayas",
    subCaption: "Misty Tea Gardens, Kanchenjunga Sunrises & Heritage Trails",
  },
] as const;

export const HIGHLIGHT_STATS = [
  {
    id: "destinations",
    title: "Explore 100+ Destinations",
    subtitle: "Across India and popular global getaways",
    icon: "globe" as const,
  },
  {
    id: "customized",
    title: "Customized Tour Packages",
    subtitle: "Itineraries tailored to your pace and preferences",
    icon: "sparkles" as const,
  },
  {
    id: "coverage",
    title: "Domestic & International Travel",
    subtitle: "From Himalayan hills to iconic ocean islands",
    icon: "plane" as const,
  },
  {
    id: "assistance",
    title: "Personalized Travel Assistance",
    subtitle: "Dedicated support from planning to your return",
    icon: "headset" as const,
  },
] as const;

export const DESTINATIONS: Destination[] = [
  {
    id: "kashmir",
    name: "Kashmir",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Shikara glides on Dal Lake, pine valleys of Pahalgam, and snow-crowned meadows of Gulmarg.",
    overview:
      "Often celebrated as paradise on earth, Kashmir blends serene houseboat stays in Srinagar with alpine vistas across Gulmarg, Sonamarg, and Pahalgam.",
    image: "/images/destinations/kashmir.jpg",
    alt: "Traditional wooden shikara and houseboats on Dal Lake surrounded by Himalayan peaks in Kashmir",
    bestSeason: "March – October (Snow in Dec – Feb)",
    idealDuration: "5–7 Days",
    highlights: [
      "Dal Lake Shikara Ride & Houseboat Stay",
      "Gulmarg Gondola & Alpine Meadows",
      "Pahalgam Betaab & Aru Valley",
      "Mughal Gardens & Local Craft Markets",
    ],
    featuredOrder: 1,
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Cedar-scented hills of Shimla, adventure valleys of Manali, and tranquil Dharamshala retreats.",
    overview:
      "A mountain sanctuary offering scenic hill drives, snow-dusted passes, riverside cafes, and serene Himalayan monasteries suited for families, couples, and adventurers.",
    image: "/images/destinations/himachal.jpg",
    alt: "Scenic pine-covered mountains and alpine river valley in Manali, Himachal Pradesh",
    bestSeason: "March – June & October – February",
    idealDuration: "5–7 Days",
    highlights: [
      "Solang Valley & Atal Tunnel Excursion",
      "Shimla Ridge & Kufri Viewpoints",
      "Dharamshala & McLeod Ganj Monasteries",
      "Kasol & Scenic Parvati Valley",
    ],
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Majestic forts, royal pink sandstone palaces, golden Thar desert dunes, and living heritage.",
    overview:
      "Step into India's royal heartland spanning Jaipur's iconic Hawa Mahal, Udaipur's romantic lakes, Jodhpur's blue quarters, and Jaisalmer's sunlit desert camps.",
    image: "/images/destinations/rajasthan.jpg",
    alt: "Hawa Mahal Palace of Winds in Jaipur, Rajasthan glowing in warm golden-hour sunlight",
    bestSeason: "October – March",
    idealDuration: "6–8 Days",
    highlights: [
      "Jaipur Hawa Mahal & Amber Fort",
      "Udaipur Lake Pichola Boat Cruise",
      "Jodhpur Mehrangarh Fort Views",
      "Jaisalmer Sam Sand Dunes Evening",
    ],
    featuredOrder: 2,
  },
  {
    id: "kerala",
    name: "Kerala",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Palm-fringed Alleppey backwaters, misty Munnar tea estates, and tranquil Kovalam shores.",
    overview:
      "God's Own Country weaves emerald lagoons, rolling cardamom and tea hills, wildlife sanctuaries, and rejuvenating Ayurvedic hospitality into one unhurried journey.",
    image: "/images/destinations/kerala.jpg",
    alt: "Traditional wooden houseboat cruising calm palm-lined Kerala backwaters at sunset",
    bestSeason: "September – March",
    idealDuration: "5–7 Days",
    highlights: [
      "Alleppey Private Houseboat Stay",
      "Munnar Tea Gardens & Eravikulam Hills",
      "Thekkady Periyar Wildlife Boating",
      "Kovalam & Varkala Coastal Sunsets",
    ],
    featuredOrder: 3,
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Golden Arabian Sea beaches, Portuguese heritage quarters, and vibrant coastal evenings.",
    overview:
      "Whether you crave lively beach clubs in North Goa or peaceful swaying-palm coves in South Goa, this coastal gem delivers sunshine, seafood, and timeless charm.",
    image: "/images/destinations/goa.jpg",
    alt: "Golden sunset over calm turquoise waters at Palolem Beach in South Goa",
    bestSeason: "November – March",
    idealDuration: "3–5 Days",
    highlights: [
      "South Goa Palolem & Agonda Beaches",
      "Old Goa Heritage Churches & Fontainhas",
      "Water Sports & Sunset Cruises",
      "Chapora Fort & Coastal Dining",
    ],
  },
  {
    id: "sikkim",
    name: "Sikkim",
    country: "India",
    region: "Domestic",
    shortDescription:
      "High-altitude turquoise glacial lakes, Himalayan passes, and vibrant Buddhist monasteries.",
    overview:
      "Nestled near our home region in the Eastern Himalayas, Sikkim rewards travellers with dramatic mountain corridors, rhododendron valleys, and warm hospitality.",
    image: "/images/destinations/sikkim.jpg",
    alt: "Turquoise glacial lake framed by prayer flags and snow-capped peaks in North Sikkim",
    bestSeason: "March – June & October – December",
    idealDuration: "5–7 Days",
    highlights: [
      "Gangtok, MG Marg & Rumtek Monastery",
      "Tsomgo Lake & Nathula Pass Excursion",
      "North Sikkim Lachung & Yumthang Valley",
      "Pelling Skywalk & Kanchenjunga Views",
    ],
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Misty heritage tea gardens, Tiger Hill sunrises, and iconic Himalayan views right near home.",
    overview:
      "Our backyard gem in West Bengal offers emerald terraced tea slopes, the UNESCO Toy Train experience, colonial charm, and golden morning views of Mt. Kanchenjunga.",
    image: "/images/destinations/darjeeling.jpg",
    alt: "Lush emerald tea gardens in Darjeeling with morning mist and Kanchenjunga sunrise",
    bestSeason: "March – May & October – December",
    idealDuration: "3–4 Days",
    highlights: [
      "Tiger Hill Golden Sunrise over Kanchenjunga",
      "Darjeeling Himalayan Railway Joy Ride",
      "Estate Tea Garden Walks & Tastings",
      "Batasia Loop, Peace Pagoda & Mall Road",
    ],
    featuredOrder: 4,
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Abode of clouds with soaring canyon waterfalls, living root bridges, and crystal rivers.",
    overview:
      "Discover Northeast India's greenest wonder—Shillong's crisp hill cafes, Cherrapunji's thundering Nohkalikai Falls, living root bridges, and Dawki's glassy waters.",
    image: "/images/destinations/meghalaya.jpg",
    alt: "Nohkalikai Falls plunging into a deep turquoise pool amidst misty cliffs in Meghalaya",
    bestSeason: "October – April",
    idealDuration: "5–6 Days",
    highlights: [
      "Cherrapunji Nohkalikai & Seven Sisters Falls",
      "Double-Decker Living Root Bridge Trek",
      "Dawki Umngot River Boating",
      "Shillong Peak & Mawlynnong Cleanest Village",
    ],
  },
  {
    id: "andaman-nicobar",
    name: "Andaman & Nicobar",
    country: "India",
    region: "Domestic",
    shortDescription:
      "Powdery white sands, coral reef waters, and serene island retreats in the Bay of Bengal.",
    overview:
      "Unwind on Radhanagar Beach at Havelock Island, snorkel beside vivid coral gardens at Neil Island, and explore Port Blair's rich coastal history.",
    image: "/images/destinations/andaman.jpg",
    alt: "Radhanagar Beach white sands and crystal-clear turquoise sea in Andaman & Nicobar Islands",
    bestSeason: "October – May",
    idealDuration: "5–7 Days",
    highlights: [
      "Havelock Island & Radhanagar Beach Sunset",
      "Elephant Beach Snorkeling & Scuba Diving",
      "Neil Island Natural Coral Bridge",
      "Port Blair Cellular Jail & Light Show",
    ],
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "UAE",
    region: "International",
    shortDescription:
      "Soaring skyline landmarks, desert dune safaris, waterfront cruises, and world-class leisure.",
    overview:
      "Where futuristic architecture meets Arabian hospitality—experience Burj Khalifa views, golden desert evenings, marina cruises, and iconic shopping avenues.",
    image: "/images/destinations/dubai.jpg",
    alt: "Illuminated Burj Khalifa soaring above the shimmering Dubai skyline at twilight",
    bestSeason: "November – March",
    idealDuration: "4–6 Days",
    highlights: [
      "Burj Khalifa Observation Deck & Fountain Show",
      "Golden Desert Safari with Dune Bashing & Dinner",
      "Dubai Marina Dhow Cruise & Palm Jumeirah",
      "Old Dubai Creek, Souks & Global Village",
    ],
  },
  {
    id: "thailand",
    name: "Thailand",
    country: "Thailand",
    region: "International",
    shortDescription:
      "Emerald limestone bays, vibrant Bangkok temples, tropical islands, and famed hospitality.",
    overview:
      "A favourite international getaway blending island hopping across Phi Phi and Krabi with Phuket beach resorts, cultural temples, and bustling night markets.",
    image: "/images/destinations/thailand.jpg",
    alt: "Traditional longtail boat floating in turquoise water surrounded by limestone cliffs in Phi Phi, Thailand",
    bestSeason: "November – April",
    idealDuration: "5–7 Days",
    highlights: [
      "Phi Phi & Maya Bay Island Speedboat Tour",
      "Phuket Beaches & Sunset Viewpoints",
      "Krabi Four Islands & Railay Cliffs",
      "Bangkok Grand Palace & Chao Phraya Cruise",
    ],
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore",
    region: "International",
    shortDescription:
      "Futuristic garden city skylines, Sentosa Island adventures, and effortless urban elegance.",
    overview:
      "An ideal family and couple international escape showcasing Marina Bay's iconic waterfront, glowing Gardens by the Bay, Universal Studios, and multicultural dining.",
    image: "/images/destinations/singapore.jpg",
    alt: "Marina Bay Sands and futuristic Singapore skyline illuminated over calm blue harbor waters",
    bestSeason: "Year-round (Peak: Feb – Apr)",
    idealDuration: "4–5 Days",
    highlights: [
      "Marina Bay Sands & Merlion Waterfront",
      "Gardens by the Bay Cloud Forest & Supertrees",
      "Sentosa Island & Universal Studios Singapore",
      "Night Safari & Cultural Precinct Walks",
    ],
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "International",
    shortDescription:
      "Cliffside sea temples, Ubud emerald rice terraces, private pool villas, and island calm.",
    overview:
      "The Island of the Gods pairs sacred temples like Tanah Lot with lush rainforest retreats, golden beaches, surf coves, and unforgettable sunset vistas.",
    image: "/images/destinations/bali.jpg",
    alt: "Tanah Lot sea temple perched on volcanic rocks in Bali surrounded by golden sunset ocean waves",
    bestSeason: "April – October",
    idealDuration: "5–7 Days",
    highlights: [
      "Tanah Lot & Uluwatu Cliffside Sunset Temples",
      "Ubud Rice Terraces & Sacred Jungle Sanctuaries",
      "Nusa Penida Coastal Viewpoint Day Trip",
      "Seminyak Beach Clubs & Balinese Wellness",
    ],
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "International",
    shortDescription:
      "Idyllic coral atolls, private overwater villas, and luminous turquoise ocean horizons.",
    overview:
      "Crafted for unhurried honeymoons and tranquil escapes, the Maldives offers crystal lagoon snorkeling, beachfront candlelit dinners, and secluded island serenity.",
    image: "/images/destinations/maldives.jpg",
    alt: "Luxury overwater bungalows curving over a turquoise lagoon in the Maldives",
    bestSeason: "November – April",
    idealDuration: "4–5 Days",
    highlights: [
      "Overwater or Beachfront Villa Resort Stay",
      "Snorkeling Over Vibrant Coral Lagoons",
      "Sunset Dolphin Cruise & Ocean Dining",
      "Speedboat or Seaplane Atoll Transfers",
    ],
    featuredOrder: 5,
  },
];

export const PACKAGE_CATEGORIES: Array<"All" | PackageCategory> = [
  "All",
  "Family Tour Packages",
  "Honeymoon Packages",
  "Adventure Tours",
  "Weekend Getaways",
  "Group Tours",
  "Domestic Holidays",
  "International Holidays",
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: "kashmir-family-paradise",
    title: "Kashmir Valley Family Escape",
    destination: "Kashmir",
    duration: "6 Days / 5 Nights",
    categories: ["Family Tour Packages", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Relaxed family-paced journey covering Srinagar houseboats, Mughal Gardens, Gulmarg, and Pahalgam valleys.",
    overview:
      "Designed for multi-generational comfort with private transfers, scenic sightseeing, and curated hotel options in Srinagar and Pahalgam.",
    image: "/images/destinations/kashmir.jpg",
    alt: "Dal Lake shikara and Himalayan backdrop for Kashmir family package",
    badge: "Family Favourite",
    highlights: [
      "Srinagar Dal Lake Shikara Ride & Houseboat Experience",
      "Day excursion to Gulmarg meadows & Gandola viewpoint",
      "Pahalgam riverside leisure & Lidder Valley views",
      "Flexible private vehicle transfers throughout",
    ],
    inclusions: [
      "Hotel & houseboat accommodation assistance",
      "Daily breakfast & dinner plan options",
      "Private sightseeing & airport transfers",
      "Dedicated WhatsApp trip coordination",
    ],
  },
  {
    id: "maldives-honeymoon-retreat",
    title: "Maldives Overwater Romance",
    destination: "Maldives",
    duration: "4 Days / 3 Nights",
    categories: ["Honeymoon Packages", "International Holidays"],
    startingPrice: null,
    shortDescription:
      "Unwind together above glassy turquoise lagoons with resort stays, transfers, and serene sunset moments.",
    overview:
      "An intimate tropical retreat tailored for couples—from beachfront pool villas to iconic overwater bungalows with personalized resort selection.",
    image: "/images/destinations/maldives.jpg",
    alt: "Overwater lagoon villas in Maldives for honeymoon retreat",
    badge: "Honeymoon",
    highlights: [
      "Handpicked beachfront or overwater villa options",
      "Round-trip airport speedboat or seaplane assistance",
      "Optional sunset cruise & floating breakfast setup",
      "Custom meal plans matched to your preference",
    ],
    inclusions: [
      "Resort booking assistance & room category guidance",
      "Return resort transfer coordination",
      "Special honeymoon request coordination",
      "Pre-departure travel documentation support",
    ],
  },
  {
    id: "sikkim-darjeeling-adventure",
    title: "Darjeeling & Sikkim Himalayan Trail",
    destination: "Darjeeling & Sikkim",
    duration: "6 Days / 5 Nights",
    categories: ["Adventure Tours", "Group Tours", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "High-altitude lakes, misty tea estates, mountain monasteries, and Tiger Hill sunrise views from the Eastern Himalayas.",
    overview:
      "Curated from our home region near Darjeeling for seamless mountain logistics, safe hill transfers, and unforgettable Kanchenjunga panoramas.",
    image: "/images/destinations/sikkim.jpg",
    alt: "High-altitude Himalayan lake and prayer flags in Sikkim",
    badge: "Local Expertise",
    highlights: [
      "Tiger Hill sunrise & Darjeeling tea garden heritage",
      "Gangtok sightseeing & iconic mountain monastery visits",
      "Tsomgo Lake & high-altitude scenic pass excursion",
      "Ideal routing from NJP / Bagdogra",
    ],
    inclusions: [
      "Private SUV / hill-ready transportation assistance",
      "Handpicked hillside stays & meal options",
      "Permit guidance for restricted Sikkim sectors",
      "End-to-end local trip assistance",
    ],
  },
  {
    id: "darjeeling-weekend-getaway",
    title: "Misty Darjeeling Weekend Escape",
    destination: "Darjeeling",
    duration: "3 Days / 2 Nights",
    categories: ["Weekend Getaways", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Quick refreshing retreat through emerald tea plantations, heritage cafés, Batasia Loop, and golden peaks.",
    overview:
      "Perfect for a long weekend recharge—easy travel connections from Bagdogra and NJP into cool Himalayan breezes and timeless hill views.",
    image: "/images/destinations/darjeeling.jpg",
    alt: "Darjeeling tea slopes at sunrise with mountain backdrop",
    badge: "Quick Escape",
    highlights: [
      "Early-morning Tiger Hill Kanchenjunga sunrise",
      "Batasia Loop & Ghoom Monastery stopovers",
      "Tea estate walk & authentic Darjeeling tea tasting",
      "Evening stroll along Chowrasta & Mall Road",
    ],
    inclusions: [
      "Boutique hotel or heritage stay options",
      "NJP / Bagdogra pickup & drop assistance",
      "Local sightseeing transport",
      "Flexible arrival and departure timing",
    ],
  },
  {
    id: "kerala-honeymoon-backwaters",
    title: "Kerala Backwaters & Hills Retreat",
    destination: "Kerala",
    duration: "6 Days / 5 Nights",
    categories: ["Honeymoon Packages", "Family Tour Packages", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Emerald tea hills of Munnar paired with tranquil private houseboat cruising along Alleppey canals.",
    overview:
      "A soothing southern escape blending misty highland mornings, spice-scented walks, and golden sunset drifts across palm-lined backwaters.",
    image: "/images/destinations/kerala.jpg",
    alt: "Kerala houseboat cruising emerald backwaters lined with coconut palms",
    badge: "Best Seller Style",
    highlights: [
      "Scenic Munnar tea garden viewpoints & waterfalls",
      "Traditional Kerala houseboat experience in Alleppey",
      "Optional Thekkady wildlife & spice plantation tour",
      "Kochi heritage waterfront exploration",
    ],
    inclusions: [
      "Resort & houseboat accommodation assistance",
      "Private air-conditioned chauffeur-driven cab",
      "Custom meal preferences",
      "Personalized itinerary pacing",
    ],
  },
  {
    id: "goa-coastal-weekend",
    title: "Goa Sun, Sand & Heritage Break",
    destination: "Goa",
    duration: "4 Days / 3 Nights",
    categories: ["Weekend Getaways", "Group Tours", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Golden beaches, colourful Latin quarters, water sports, and relaxed sunsets tailored for friends or couples.",
    overview:
      "Choose lively North Goa energy or peaceful South Goa bays—we build the stay, transfers, and sightseeing around your exact vibe.",
    image: "/images/destinations/goa.jpg",
    alt: "Sunset over Palolem Beach bay in South Goa",
    highlights: [
      "Curated North or South Goa coastal stay options",
      "Old Goa heritage churches & Fontainhas walk",
      "Sunset beach spots & optional Mandovi cruise",
      "Private airport/station transfers available",
    ],
    inclusions: [
      "Hotel / beach resort booking assistance",
      "Arrival & departure transfer coordination",
      "Optional water sports & cruise bookings",
      "WhatsApp travel support",
    ],
  },
  {
    id: "rajasthan-royal-group",
    title: "Royal Rajasthan Heritage Circuit",
    destination: "Rajasthan",
    duration: "7 Days / 6 Nights",
    categories: ["Group Tours", "Family Tour Packages", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Explore grand forts, pink sandstone palaces, serene lakes, and golden desert sunsets across iconic Rajasthan.",
    overview:
      "Ideal for groups and families wishing to immerse in India's regal architecture, vibrant bazaars, folk evenings, and warm hospitality.",
    image: "/images/destinations/rajasthan.jpg",
    alt: "Hawa Mahal Palace in Jaipur glowing at golden hour",
    highlights: [
      "Jaipur Hawa Mahal, Amber Fort & City Palace",
      "Udaipur Lake Pichola & heritage old city",
      "Jodhpur fort panorama & blue street trails",
      "Optional Jaisalmer desert camp experience",
    ],
    inclusions: [
      "Heritage hotel & group room block assistance",
      "Private tempo traveller / SUV transport options",
      "Sightseeing schedule with local guide coordination",
      "Complete journey support",
    ],
  },
  {
    id: "meghalaya-adventure-explorer",
    title: "Meghalaya Waterfalls & Root Bridges",
    destination: "Meghalaya",
    duration: "5 Days / 4 Nights",
    categories: ["Adventure Tours", "Group Tours", "Domestic Holidays"],
    startingPrice: null,
    shortDescription:
      "Trek to living root bridges, marvel at Cherrapunji canyon falls, and glide across Dawki's glassy waters.",
    overview:
      "An energizing Northeast adventure designed for nature lovers, photographers, and small explorer groups seeking misty trails.",
    image: "/images/destinations/meghalaya.jpg",
    alt: "Nohkalikai Falls waterfall cascading into emerald pool in Meghalaya",
    highlights: [
      "Shillong hills, Umiam Lake & vibrant cafes",
      "Cherrapunji Nohkalikai Falls & limestone caves",
      "Living root bridge nature trek experience",
      "Dawki Umngot River scenic excursion",
    ],
    inclusions: [
      "Comfortable stays across Shillong & Cherrapunji",
      "Dedicated Guwahati airport/station transfers",
      "Sightseeing vehicle & trail planning",
      "Local travel support",
    ],
  },
  {
    id: "dubai-city-desert",
    title: "Dubai Skyline & Desert Escape",
    destination: "Dubai",
    duration: "5 Days / 4 Nights",
    categories: ["International Holidays", "Family Tour Packages", "Group Tours"],
    startingPrice: null,
    shortDescription:
      "Iconic Burj Khalifa vistas, thrilling desert dune safaris, marina cruises, and vibrant city discoveries.",
    overview:
      "An effortless blend of modern luxury and Arabian heritage, tailored for first-time international travellers, families, and groups.",
    image: "/images/destinations/dubai.jpg",
    alt: "Dubai skyline featuring Burj Khalifa illuminated at blue hour",
    badge: "International",
    highlights: [
      "Guided city tour & Burj Khalifa experience",
      "Evening desert safari with cultural show & dinner",
      "Dubai Marina or Creek dhow cruise option",
      "Flexible leisure days for shopping & attractions",
    ],
    inclusions: [
      "Hotel accommodation booking assistance",
      "Airport transfers & sightseeing coordination",
      "Optional attraction pass planning",
      "Pre-trip assistance via WhatsApp",
    ],
  },
  {
    id: "bali-tropical-island",
    title: "Bali Temples, Terraces & Beaches",
    destination: "Bali",
    duration: "6 Days / 5 Nights",
    categories: ["Honeymoon Packages", "International Holidays", "Adventure Tours"],
    startingPrice: null,
    shortDescription:
      "Sacred sea temples, Ubud's lush emerald terraces, coastal cliffs, and serene villa mornings.",
    overview:
      "Balance peaceful jungle retreats in Ubud with sunlit cliffside sunsets and optional Nusa Penida island exploration.",
    image: "/images/destinations/bali.jpg",
    alt: "Tanah Lot sea temple in Bali against golden sunset ocean",
    badge: "International",
    highlights: [
      "Tanah Lot & Uluwatu cliff temple sunset tours",
      "Ubud rice terraces, waterfalls & artisan villages",
      "Optional Nusa Penida day excursion",
      "Private villa or boutique resort stay options",
    ],
    inclusions: [
      "Stay curation in Ubud & coastal areas",
      "Private island transfers & day-tour scheduling",
      "Customizable pace & experience upgrades",
      "Dedicated WhatsApp assistance",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "domestic-tours",
    title: "Domestic Tour Packages",
    description:
      "Thoughtfully crafted journeys covering Kashmir, Himachal, Rajasthan, Kerala, Goa, Sikkim, Darjeeling, Meghalaya, Andaman & more.",
    iconName: "map",
    image: "/images/destinations/rajasthan.jpg",
    alt: "Iconic Indian palace representing domestic tour packages",
  },
  {
    id: "international-tours",
    title: "International Tour Packages",
    description:
      "Seamless holiday planning for Dubai, Thailand, Singapore, Bali, Maldives, and emerging global travel experiences.",
    iconName: "globe",
    image: "/images/destinations/singapore.jpg",
    alt: "Marina Bay Sands skyline representing international tour packages",
  },
  {
    id: "family-holidays",
    title: "Family Holidays",
    description:
      "Comfortable pacing, safe stays, and engaging sightseeing crafted so every generation enjoys the journey effortlessly.",
    iconName: "users",
    image: "/images/destinations/service-family.jpg",
    alt: "Happy family strolling along a sunny coastal boardwalk",
  },
  {
    id: "honeymoon-packages",
    title: "Honeymoon Packages",
    description:
      "Romantic escapes with scenic resorts, private transfers, sunset experiences, and thoughtful personal touches.",
    iconName: "heart",
    image: "/images/destinations/service-honeymoon.jpg",
    alt: "Romantic beachfront cabana at golden sunset overlooking turquoise sea",
  },
  {
    id: "adventure-tourism",
    title: "Adventure Tourism",
    description:
      "Himalayan trails, living root bridge treks, water sports, island snorkeling, and high-altitude scenic circuits.",
    iconName: "mountain",
    image: "/images/destinations/service-adventure.jpg",
    alt: "Trekker walking along a dramatic Himalayan mountain ridge above clouds",
  },
  {
    id: "group-tours",
    title: "Group Tours",
    description:
      "Well-coordinated trips for friends, corporate outings, school groups, and extended family celebrations.",
    iconName: "compass",
    image: "/images/destinations/thailand.jpg",
    alt: "Scenic island bay ideal for group tours and excursions",
  },
  {
    id: "customized-planning",
    title: "Customized Travel Planning",
    description:
      "Every route, stay tier, activity, and pace is shaped around your travel dates, interests, and preferred comfort.",
    iconName: "sparkles",
    image: "/images/destinations/service-culture.jpg",
    alt: "Heritage sandstone palace courtyard representing bespoke cultural travel",
  },
  {
    id: "hotel-assistance",
    title: "Hotel Booking Assistance",
    description:
      "Verified recommendations across boutique hill stays, heritage properties, family hotels, and island resorts.",
    iconName: "building",
    image: "/images/destinations/service-hotel.jpg",
    alt: "Luxury resort infinity pool overlooking misty mountain valley at dusk",
  },
  {
    id: "transport-assistance",
    title: "Transportation Assistance",
    description:
      "Reliable airport pickups, railway transfers, private SUVs for mountain highways, and smooth intercity coordination.",
    iconName: "car",
    image: "/images/destinations/service-transport.jpg",
    alt: "Modern white tourist SUV travelling on a winding Himalayan mountain road",
  },
  {
    id: "complete-assistance",
    title: "Complete Travel Assistance",
    description:
      "Responsive guidance before departure and throughout your trip via WhatsApp so you travel with confidence.",
    iconName: "headset",
    image: "/images/hero/about-journey.jpg",
    alt: "Travellers overlooking misty valley mountains with complete travel guidance",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: "personalized",
    title: "Personalized Travel Planning",
    description:
      "No rigid cookie-cutter plans—every itinerary starts with your dates, interests, and preferred travel rhythm.",
    icon: "sparkles" as const,
  },
  {
    id: "coverage",
    title: "Domestic & International Destinations",
    description:
      "One trusted travel partner covering beloved Indian circuits and sought-after international escapes.",
    icon: "globe" as const,
  },
  {
    id: "customer-focus",
    title: "Customer-Focused Service",
    description:
      "Transparent communication, honest recommendations, and careful attention to traveller comfort at every step.",
    icon: "heart" as const,
  },
  {
    id: "customized",
    title: "Customized Travel Experiences",
    description:
      "Tailored stays, sightseeing combinations, and private transport options for families, couples, and groups.",
    icon: "compass" as const,
  },
  {
    id: "assistance",
    title: "Professional Travel Assistance",
    description:
      "End-to-end trip coordination from initial enquiry to hotel check-ins and scenic return transfers.",
    icon: "shield" as const,
  },
  {
    id: "whatsapp",
    title: "Easy WhatsApp Communication",
    description:
      "Reach us directly on WhatsApp for quick quotes, itinerary updates, and real-time support while travelling.",
    icon: "message" as const,
  },
] as const;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Mountains",
  "Beaches",
  "Landscapes",
  "International",
  "Adventure",
  "Culture",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-kashmir",
    title: "Morning Shikara on Dal Lake",
    location: "Kashmir, India",
    category: "Mountains",
    image: "/images/destinations/kashmir.jpg",
    alt: "Dal Lake shikara against snow-capped Himalayan peaks in Kashmir",
    span: "wide",
  },
  {
    id: "g-andaman",
    title: "Radhanagar Turquoise Shore",
    location: "Andaman & Nicobar",
    category: "Beaches",
    image: "/images/destinations/andaman.jpg",
    alt: "Crystal turquoise water and white sand at Radhanagar Beach, Andaman",
    span: "normal",
  },
  {
    id: "g-darjeeling",
    title: "Golden Sunrise Tea Slopes",
    location: "Darjeeling, West Bengal",
    category: "Landscapes",
    image: "/images/destinations/darjeeling.jpg",
    alt: "Rolling green tea plantations and misty Kanchenjunga in Darjeeling",
    span: "normal",
  },
  {
    id: "g-dubai",
    title: "Burj Khalifa Twilight Skyline",
    location: "Dubai, UAE",
    category: "International",
    image: "/images/destinations/dubai.jpg",
    alt: "Burj Khalifa illuminated over Dubai lake at twilight",
    span: "normal",
  },
  {
    id: "g-adventure",
    title: "Above the Himalayan Clouds",
    location: "High-Altitude Trail",
    category: "Adventure",
    image: "/images/destinations/service-adventure.jpg",
    alt: "Trekker walking along a dramatic Himalayan ridge above morning clouds",
    span: "normal",
  },
  {
    id: "g-rajasthan",
    title: "Palace of Winds Glow",
    location: "Jaipur, Rajasthan",
    category: "Culture",
    image: "/images/destinations/rajasthan.jpg",
    alt: "Hawa Mahal pink sandstone facade glowing at golden hour in Jaipur",
    span: "wide",
  },
  {
    id: "g-maldives",
    title: "Lagoon Overwater Sanctuary",
    location: "Maldives",
    category: "Beaches",
    image: "/images/destinations/maldives.jpg",
    alt: "Luxury overwater bungalows stretching over turquoise lagoon in Maldives",
    span: "normal",
  },
  {
    id: "g-meghalaya",
    title: "Nohkalikai Canyon Cascade",
    location: "Cherrapunji, Meghalaya",
    category: "Landscapes",
    image: "/images/destinations/meghalaya.jpg",
    alt: "Nohkalikai Falls plunging into turquoise pool surrounded by misty cliffs",
    span: "normal",
  },
  {
    id: "g-sikkim",
    title: "Glacial Waters & Prayer Flags",
    location: "North Sikkim, India",
    category: "Mountains",
    image: "/images/destinations/sikkim.jpg",
    alt: "Turquoise glacial lake framed by prayer flags and snow peaks in Sikkim",
    span: "normal",
  },
  {
    id: "g-bali",
    title: "Tanah Lot Sea Temple Sunset",
    location: "Bali, Indonesia",
    category: "Culture",
    image: "/images/destinations/bali.jpg",
    alt: "Tanah Lot temple silhouetted against golden waves at sunset in Bali",
    span: "normal",
  },
  {
    id: "g-singapore",
    title: "Marina Bay Reflection",
    location: "Singapore",
    category: "International",
    image: "/images/destinations/singapore.jpg",
    alt: "Marina Bay Sands and Singapore harbor lights at night",
    span: "wide",
  },
  {
    id: "g-kerala",
    title: "Tranquil Backwater Cruise",
    location: "Alleppey, Kerala",
    category: "Landscapes",
    image: "/images/destinations/kerala.jpg",
    alt: "Wooden houseboat gliding on palm-lined Kerala backwaters at sunset",
    span: "normal",
  },
];

/**
 * Placeholder testimonial slots for layout review during development.
 * Replace with verified customer reviews before publishing live.
 */
export const PLACEHOLDER_TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: "placeholder-1",
    slotLabel: "Placeholder Review 01",
    travelerRole: "Traveller Name — City (To Be Added)",
    tripType: "Family Holiday Slot",
    quote:
      "Placeholder space reserved for a verified Yatra Pulse guest review sharing their experience with family itinerary planning, comfortable stays, and WhatsApp coordination.",
  },
  {
    id: "placeholder-2",
    slotLabel: "Placeholder Review 02",
    travelerRole: "Traveller Name — City (To Be Added)",
    tripType: "Honeymoon Package Slot",
    quote:
      "Placeholder space reserved for a genuine couple's story highlighting seamless transfers, scenic destination recommendations, and personalized travel assistance.",
  },
  {
    id: "placeholder-3",
    slotLabel: "Placeholder Review 03",
    travelerRole: "Traveller Name — City (To Be Added)",
    tripType: "International / Group Tour Slot",
    quote:
      "Placeholder space reserved for a verified traveller testimonial covering domestic or international tour arrangements managed by Yatra Pulse.",
  },
];
