export const company = {
  name: "Asdam Technical Glass Company",
  nameAr: "شركة اسدام الفنية للزجاج",
  founded: 1990,
  founder: "Eng. Saad Hamid Al-Thobyty",
  tagline: "Beyond Glass. Building Dreams.",
  subTagline: "Premium Architectural Glass Solutions Since 1990",
  email: "saadco2002@gmail.com",
  phones: ["+966 54 504 7777", "+966 55 277 7756"],
  address: "Asfan Industrial Area, AlHijra Road, Asfan, Makkah Region",
  mapQuery: "Asfan Industrial Area, AlHijra Road, Asfan, Makkah, Saudi Arabia",
};

export const stats = [
  { value: 30, suffix: "+", label: "Years Experience" },
  { value: 1990, suffix: "", label: "Since" },
  { value: 100, suffix: "%", label: "High Performance Glass" },
  { value: 1, suffix: "st", label: "Trusted Across Saudi Arabia" },
];

export const intro = {
  paragraphs: [
    "Asdam Technical Glass Company prides itself in manufacturing and supplying customers with high-quality products.",
    "Asdam actively engages in the local market and has built a reputation of prompt supply to many customers with excellent products.",
    "Asdam Technical Glass Company has achieved an excellent position in Architectural glass.",
    "Asdam Technical Glass Company staff members are well-trained through programs that allow only the highest quality of service, care, and prompt delivery procedures.",
  ],
  plan: [
    "We are committed to long-term growth.",
    "We are devoted to total customer satisfaction.",
    "We promise continuous improvement in all that we do.",
    "We are dedicated to the highest business standards.",
  ],
};

export const vision =
  "We strive to become the «One Stop Shop» glass processing company for the construction market and to lead the market with innovative products and outstanding services to comply with the Kingdom's 2030 Vision.";

export const mission =
  "We aim for excellence in providing the best in class quality products and technical support for the local and international market in a timely and professional manner.";

export const goal = "To provide quality services, values, and trust to all clients.";

export const values = {
  title: "Trust & Quality",
  body: "Your trust and our quality are equally prioritized, as we believe that trust is like glass; once broken, it will never be the same.",
  commitments: [
    "Provide high-performance products.",
    "Attention to specifications and requirements",
    "Deliver in a timely manner.",
  ],
};

export const ceoMessage = {
  quote:
    "Asdam Technical Glass Company was founded in 1990 by the Chairman of the Board of Directors, Eng. Saad Hamid Al-Thobyty. Asdam Technical Glass Company built a strong reputation in the construction and industrial sectors with more than 30 years of experience in the market. We have crowned this by establishing an integrated factory for manufacturing glass using the latest international systems and the latest machines from the most prominent global companies specialized in producing glass manufacturing machines of various types to meet all market requirements. We look forward to becoming one of the leading and most competitive companies in this field and keeping pace with Vision 2030.",
  name: "Eng. Saad Hamid Al-Thobyty",
  title: "Chairman of the Board of Directors",
};

export type Product = {
  slug: string;
  name: string;
  short: string;
  description: string;
  points: string[];
};

export const products: Product[] = [
  {
    slug: "igu",
    name: "Insulated Glass Units",
    short: "IGU",
    description:
      "The best combination of glass and technology for maximum reduction in heat transfer, shading protection, acoustics dampening, security, and overall energy efficiency.",
    points: [
      "Reflective with laminated Low-E glass",
      "High-performance I.G. unit for good energy efficiency",
      "Reflective with clear — ideal for Gulf climates",
      "Custom thickness 4mm–15mm, unit 12mm–52mm",
      "Max size 2500 × 3500mm",
    ],
  },
  {
    slug: "laminated-safety-glass",
    name: "Laminated Safety Glass",
    short: "Safety",
    description:
      "Engineered for structural integrity and security, holding fragments together on impact for maximum safety in architectural applications.",
    points: [
      "Superior impact & sound resistance",
      "UV filtering interlayer",
      "Ideal for façades, skylights & balustrades",
    ],
  },
  {
    slug: "decorative-glass",
    name: "Decorative Glass",
    short: "Decorative",
    description:
      "Sand-blasted and Georgian bar décor finishes in gold, white, black and champagne tones for refined architectural expression.",
    points: [
      "Sand Blasted Glass",
      "Georgian Bar Décor — Gold / White / Black / Champagne",
      "Custom patterns on request",
    ],
  },
  {
    slug: "tempered-glass",
    name: "Tempered Glass",
    short: "Tempered",
    description:
      "Fully toughened glass, approximately five times stronger than annealed glass, engineered for safety and frameless façades.",
    points: [
      "Fractures into small, harmless particles",
      "Thermal stress resistance up to 700°C",
      "Frameless façades, doors & balustrades",
    ],
  },
  {
    slug: "heat-treated-glass",
    name: "Heat Treated Glass",
    short: "HTG",
    description:
      "Processed through a tempering oven using LandGlass technology to increase strength against impact, mechanical loads and thermal stress breakage.",
    points: [
      "Thickness 4mm–19mm",
      "Jumbo glass up to 3210 × 6000mm",
      "Negligible distortion, minimal iridescence",
    ],
  },
  {
    slug: "pre-process-glass",
    name: "Pre-Process Glass",
    short: "Pre-Process",
    description:
      "An advanced glass processing center offering cut-outs of any shape, holes, drilling, counter-sinking, edge grinding, seaming and polishing.",
    points: [
      "Polishing, drilling & milling machines",
      "Shape edging and polishing",
      "Doors, partitions, skylights & displays",
    ],
  },
];

export type Project = {
  name: string;
  location: string;
  image: string;
  system?: string;
  date?: string;
};

export const projects: Project[] = [
  {
    name: "Oscar Tower",
    location: "King AbdulAziz Road, Jeddah",
    image: "/images/project-oscar-tower-real.webp",
    system: "Silicon Joint",
    date: "2020 – 2021",
  },
  {
    name: "Saudi Airlines — Central Reservation",
    location: "Jeddah City",
    image: "/images/project-saudi-airlines.webp",
    system: "Silicon Joint",
    date: "2013 – 2014",
  },
  {
    name: "Yemenia Hotel",
    location: "Abha",
    image: "/images/project-yemenia-hotel.webp",
    system: "Curtain Wall",
    date: "2023 – 2024",
  },
  {
    name: "Hira ASQUER",
    location: "Zone Development",
    image: "/images/project-hira-asquer.webp",
    system: "Silicon Joint",
    date: "2023 – 2024",
  },
  {
    name: "Downey Medical Center",
    location: "Abha",
    image: "/images/project-downey-medical.webp",
    system: "Silicon Joint",
    date: "2013 – 2014",
  },
  {
    name: "Hotel Building",
    location: "Abha",
    image: "/images/project-hotel-abha-1.webp",
    system: "Silicon Joint",
    date: "2008 – 2009",
  },
  {
    name: "Hotel Building",
    location: "Abha",
    image: "/images/project-hotel-abha-2.webp",
    system: "Silicon Joint with Cladding",
    date: "2010 – 2011",
  },
  {
    name: "Private Villa",
    location: "Al Taif",
    image: "/images/project-private-villa-altaif.webp",
  },
  {
    name: "Jeddah Square",
    location: "King Abd Alaziz Road, Jeddah",
    image: "/images/project-jeddah-square.webp",
  },
  {
    name: "Bank AlQutaibi",
    location: "Aden, Yemen",
    image: "/images/project-bank-alqutaibi.webp",
  },
  {
    name: "Dar Aldyafah Hotel",
    location: "Makkah",
    image: "/images/project-dar-aldyafah-hotel.webp",
  },
  {
    name: "Sultan Square",
    location: "Prince Sultan Street",
    image: "/images/project-sultan-square.webp",
  },
  {
    name: "Bin Bariq Building",
    location: "Abha",
    image: "/images/project-bin-bariq.webp",
  },
  {
    name: "Bin Jubran Building",
    location: "Abha",
    image: "/images/project-bin-jubran.webp",
  },
  {
    name: "Commercial Building",
    location: "Prince Sultan Road",
    image: "/images/project-commercial-prince-sultan.webp",
  },
  {
    name: "K. AlGhamdi Building",
    location: "Palestine Street",
    image: "/images/project-kalghamdi-building.webp",
  },
];

export const whyChoose = [
  { title: "30+ Years Experience", desc: "Serving the Saudi construction and industrial sectors since 1990." },
  { title: "Innovative Manufacturing", desc: "Integrated factory built on the latest international systems." },
  { title: "High Performance Glass", desc: "Engineered for thermal efficiency, safety and clarity." },
  { title: "Trusted Quality", desc: "A reputation built on prompt supply and precision delivery." },
  { title: "Certified Products", desc: "Approved fabricator for Guardian, AGC Obeikan, Alupco & more." },
  { title: "Vision 2030 Alignment", desc: "Building toward the Kingdom's future, one façade at a time." },
];

export const machines = [
  { name: "Automatic Sealing Robot", image: "/images/machine-sealing-robot.webp" },
  { name: "Tempering Line Furnace", image: "/images/machine-tempering-furnace.webp" },
  { name: "Automatic IG Line", image: "/images/machine-ig-line.webp" },
  { name: "Automatic Cutting Line (Jumbo Size)", image: "/images/machine-cutting-jumbo.webp" },
  { name: "CNC Seaming Machine", image: "/images/machine-cnc-seaming.webp" },
  { name: "Automatic Sandblasting Machine", image: "/images/machine-sandblasting.webp" },
  { name: "Double Edger Machine", image: "/images/machine-double-edger.webp" },
  { name: "Single Edger Machine", image: "/images/machine-single-edger.webp" },
  { name: "Unloading Glass Sucker", image: "/images/machine-glass-sucker.webp" },
  { name: "Automatic Desiccant Filling Machine", image: "/images/machine-desiccant-filling.webp" },
  { name: "Automatic Spacer Bending Machine", image: "/images/machine-spacer-bending.webp" },
  { name: "Washing and Drying Machine", image: "/images/machine-washing-drying.webp" },
];

export type Certificate = {
  name: string;
  issuer: string;
  desc: string;
};

export const certificates: Certificate[] = [
  {
    name: "Commercial Registration",
    issuer: "Ministry of Commerce, KSA",
    desc: "Certified limited liability entity — registered and active under the Kingdom's Ministry of Commerce.",
  },
  {
    name: "VAT Registration Certificate",
    issuer: "Zakat, Tax and Customs Authority",
    desc: "Fully compliant VAT-registered taxpayer under Saudi Arabia's tax authority.",
  },
  {
    name: "Industrial License",
    issuer: "Ministry of Industry & Mineral Resources",
    desc: "Licensed industrial facility for glass manufacturing, aligned with Vision 2030.",
  },
  {
    name: "Environmental Permit",
    issuer: "National Center for Environmental Compliance",
    desc: "Environmental compliance clearance for the mirror & glass manufacturing facility.",
  },
  {
    name: "Civil Defense License",
    issuer: "Salamah — Saudi Civil Defense",
    desc: "Certified safety compliance for the Asfan manufacturing facility.",
  },
  {
    name: "Commercial Activity License",
    issuer: "Holy Makkah Municipality — Balady",
    desc: "Licensed commercial activity for glass mirror manufacturing in Asfan Industrial Area.",
  },
  {
    name: "Guardian Glass — Select Advantage",
    issuer: "Guardian Glass",
    desc: "Certified processor for SunGuard SN, DS, HP & ClimaGuard products, 4–8mm.",
  },
  {
    name: "AGC Obeikan Processor",
    issuer: "AGC Obeikan",
    desc: "Certified to process Sunlux, Stopray Smart, iPlus Solid, Stopray Ace & Vision glass.",
  },
];

export const fabricatorPartners = ["Somfy", "Jotun", "Alupco", "Guardian Glass", "Obeikan Glass Company"];

export const materialPartners = [
  "Guardian SunGuard",
  "Dow Corning",
  "Momentive",
  "Obeikan Investment Group",
  "AL7 — MEIPA Srl",
  "PPG Industries",
  "Fenzi",
  "AGC",
  "Saint-Gobain",
  "Profil-Glass",
  "Sika",
  "Intraco",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];
