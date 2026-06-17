export type CareerStat = {
  label: string;
  value: string;
  suffix?: string;
};

export type RaceWin = {
  round: number;
  grandPrix: string;
  circuit: string;
  date: string;
  highlight: string;
};

export type Venture = {
  id: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  metric: string;
  metricLabel: string;
};

export const careerStats: CareerStat[] = [
  { label: "World Championships", value: "7" },
  { label: "Race Wins", value: "105+" },
  { label: "Pole Positions", value: "104" },
  { label: "Podiums", value: "200+" },
];

export const wins2026: RaceWin[] = [
  {
    round: 1,
    grandPrix: "Bahrain Grand Prix",
    circuit: "Sakhir International Circuit",
    date: "March 2026",
    highlight:
      "A debut victory in red — pole to flag in his first race weekend with Scuderia Ferrari.",
  },
  {
    round: 4,
    grandPrix: "Saudi Arabian Grand Prix",
    circuit: "Jeddah Corniche Circuit",
    date: "April 2026",
    highlight:
      "A measured drive under the lights, fending off the McLarens in the closing laps.",
  },
  {
    round: 7,
    grandPrix: "Monaco Grand Prix",
    circuit: "Circuit de Monaco",
    date: "May 2026",
    highlight:
      "Masterclass through the streets of Monte Carlo — a fourth win in the principality.",
  },
  {
    round: 11,
    grandPrix: "British Grand Prix",
    circuit: "Silverstone Circuit",
    date: "July 2026",
    highlight:
      "A record-extending home triumph at Silverstone, his first in Ferrari red.",
  },
  {
    round: 15,
    grandPrix: "Italian Grand Prix",
    circuit: "Autodromo Nazionale Monza",
    date: "September 2026",
    highlight:
      "The tifosi erupt as he takes Ferrari to the top step at the Temple of Speed.",
  },
  {
    round: 19,
    grandPrix: "Singapore Grand Prix",
    circuit: "Marina Bay Street Circuit",
    date: "October 2026",
    highlight:
      "Flawless under the floodlights — a strategic masterclass in the heat of Southeast Asia.",
  },
];

export const ventures: Venture[] = [
  {
    id: "mission-44",
    name: "Mission 44",
    category: "Foundation",
    year: "Est. 2021",
    tagline: "Building a fairer future for young people.",
    description:
      "A foundation dedicated to supporting, championing, and empowering young people from underrepresented groups to succeed in STEM and motorsport.",
    metric: "£20M",
    metricLabel: "Pledged to youth opportunity",
  },
  {
    id: "neat-burger",
    name: "Neat Burger",
    category: "Hospitality",
    year: "Est. 2019",
    tagline: "The future of fast food is plant-based.",
    description:
      "A planet-friendly, plant-based burger chain redefining sustainable dining across the globe — better for you, better for the world.",
    metric: "12+",
    metricLabel: "Cities worldwide",
  },
  {
    id: "plus-44",
    name: "+44",
    category: "Fashion",
    year: "Est. 2022",
    tagline: "Where sport meets self-expression.",
    description:
      "A creative house and fashion label born from the racetrack — bold, inclusive design that moves between the grid and the street.",
    metric: "S/S 26",
    metricLabel: "Latest collection",
  },
];

export const navLinks = [
  { label: "Career", href: "#career" },
  { label: "Ventures", href: "#ventures" },
  { label: "Mission", href: "#mission" },
];
