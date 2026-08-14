export type ServiceCategory = "hair" | "beard" | "facial" | "atelier";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMin: number;
  price: number;
  description: string;
};

export const categoryLabels: Record<ServiceCategory, string> = {
  hair: "Hair",
  beard: "Beard & Shave",
  facial: "Facial Grooming",
  atelier: "Atelier Rituals",
};

export const services: Service[] = [
  {
    id: "signature-cut",
    name: "The Signature Cut",
    category: "hair",
    durationMin: 45,
    price: 85,
    description:
      "Faraz’s considered cut — consultation, scissor work, and a refined finish tailored to bone structure and texture.",
  },
  {
    id: "classic-cut",
    name: "Classic Gentleman’s Cut",
    category: "hair",
    durationMin: 40,
    price: 70,
    description:
      "A timeless, clean silhouette. Wash, precision cut, and classic styling with hot-towel comfort.",
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    category: "hair",
    durationMin: 45,
    price: 75,
    description:
      "Seamless clipper work from skin to length, finished with detail around the hairline and neck.",
  },
  {
    id: "scissor-cut",
    name: "Scissor Cut",
    category: "hair",
    durationMin: 50,
    price: 90,
    description:
      "All-scissor shaping for medium to longer hair. Soft internal layers, movement, and a natural fall.",
  },
  {
    id: "textured-crop",
    name: "Textured Crop",
    category: "hair",
    durationMin: 40,
    price: 75,
    description:
      "A contemporary crop with lived-in texture. Point-cutting and product work for effortless hold.",
  },
  {
    id: "buzz-cut",
    name: "Buzz Cut",
    category: "hair",
    durationMin: 20,
    price: 40,
    description:
      "Even, architectural length all over. Quick, exacting, and immaculately finished.",
  },
  {
    id: "long-shape",
    name: "Long Hair Shape",
    category: "hair",
    durationMin: 55,
    price: 95,
    description:
      "Restorative shaping for longer lengths — weight removal, ends, and a polished blow-dry.",
  },
  {
    id: "junior-cut",
    name: "Junior Cut",
    category: "hair",
    durationMin: 30,
    price: 45,
    description:
      "A patient, precise cut for young gentlemen twelve and under.",
  },
  {
    id: "beard-sculpt",
    name: "Beard Sculpt",
    category: "beard",
    durationMin: 30,
    price: 45,
    description:
      "Line, density, and architecture. A full sculpt with blade work and conditioning oils.",
  },
  {
    id: "beard-trim",
    name: "Precision Beard Trim",
    category: "beard",
    durationMin: 25,
    price: 38,
    description:
      "Maintenance trim to keep the beard sharp between sculpts, with cheek and neckline refinement.",
  },
  {
    id: "hot-towel-shave",
    name: "Hot Towel Shave",
    category: "beard",
    durationMin: 40,
    price: 60,
    description:
      "Steaming towels, rich lather, and a close, comfortable shave. The classic barber’s ritual.",
  },
  {
    id: "straight-razor",
    name: "Straight Razor Shave",
    category: "beard",
    durationMin: 45,
    price: 70,
    description:
      "A traditional straight-razor shave with hot towels, pre-shave oil, and a cooling finish.",
  },
  {
    id: "mustache",
    name: "Mustache Grooming",
    category: "beard",
    durationMin: 15,
    price: 22,
    description:
      "Detailed mustache shaping, wax, and a clean lip line.",
  },
  {
    id: "beard-oil",
    name: "Beard Oil Treatment",
    category: "beard",
    durationMin: 20,
    price: 32,
    description:
      "Warm oil infusion, comb-through, and a soft finish to restore lustre and calm the skin beneath.",
  },
  {
    id: "atelier-facial",
    name: "The Atelier Facial",
    category: "facial",
    durationMin: 45,
    price: 95,
    description:
      "A complete men’s facial: cleanse, steam, extraction as needed, mask, and a tailored moisturising finish.",
  },
  {
    id: "deep-cleanse",
    name: "Deep Cleanse Facial",
    category: "facial",
    durationMin: 40,
    price: 80,
    description:
      "Clarifying cleanse for congested skin. Steam, gentle extraction, and a calming recovery mask.",
  },
  {
    id: "hot-towel-facial",
    name: "Hot Towel Facial",
    category: "facial",
    durationMin: 30,
    price: 58,
    description:
      "A restorative sequence of hot towels, botanical oils, and a quiet facial massage.",
  },
  {
    id: "extraction",
    name: "Blackhead Extraction",
    category: "facial",
    durationMin: 25,
    price: 48,
    description:
      "Focused treatment for T-zone congestion, followed by a soothing antiseptic finish.",
  },
  {
    id: "face-massage",
    name: "Luxury Face Massage",
    category: "facial",
    durationMin: 30,
    price: 55,
    description:
      "Sculpting massage to ease tension through the jaw, temples, and brow. Warm oils, unhurried pace.",
  },
  {
    id: "brow-groom",
    name: "Eyebrow Grooming",
    category: "facial",
    durationMin: 15,
    price: 28,
    description:
      "A discreet tidy — stray hairs, a clean arch, and a natural masculine line.",
  },
  {
    id: "detailing",
    name: "Nose & Ear Detailing",
    category: "facial",
    durationMin: 15,
    price: 22,
    description:
      "Precise wax or trim detailing for a finished, well-kept appearance.",
  },
  {
    id: "scalp-treatment",
    name: "Scalp Treatment",
    category: "facial",
    durationMin: 30,
    price: 55,
    description:
      "Exfoliation, botanical tonic, and massage to restore the scalp before a cut or on its own.",
  },
  {
    id: "gentleman",
    name: "The Gentleman",
    category: "atelier",
    durationMin: 70,
    price: 115,
    description:
      "Signature cut and beard sculpt in a single sitting. The essential Faraz Malik appointment.",
  },
  {
    id: "executive",
    name: "The Executive",
    category: "atelier",
    durationMin: 110,
    price: 175,
    description:
      "Cut, beard, and a hot-towel facial. For the man who arrives with little time and leaves with presence.",
  },
  {
    id: "royal",
    name: "The Royal Atelier",
    category: "atelier",
    durationMin: 140,
    price: 240,
    description:
      "The full ritual: signature cut, straight-razor or beard sculpt, facial, brow, and detailing.",
  },
  {
    id: "cut-and-shave",
    name: "Cut & Hot Towel Shave",
    category: "atelier",
    durationMin: 80,
    price: 135,
    description:
      "A classic pairing — the cut, then the shave. Unhurried, exact, and deeply traditional.",
  },
];

export const servicesById = Object.fromEntries(
  services.map((service) => [service.id, service]),
) as Record<string, Service>;

export function getServicesByCategory(category: ServiceCategory) {
  return services.filter((service) => service.category === category);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (rest === 0) return hours === 1 ? "1 hr" : `${hours} hr`;
  return `${hours} hr ${rest} min`;
}
