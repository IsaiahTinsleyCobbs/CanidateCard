export interface Candidate {
  id: string;
  name: string;
  party: string;
  position: string;
  photo: string;
  bio: string;
  campaign: {
    slogan: string;
    website: string;
    email: string;
  };
  stats: {
    votes: number;
    donors: number;
    totalRaised: number;
  };
}

export interface Vote {
  id: string;
  candidateId: string;
  voterId: string;
  timestamp: string;
  location: string;
}

export interface Donor {
  id: string;
  name: string;
  email: string;
  candidateId: string;
  amount: number;
  date: string;
  recurring: boolean;
}

// Mock Candidates
export const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    party: "Democratic Party",
    position: "Mayor",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "Sarah Johnson has served on the city council for 8 years and has championed affordable housing, green energy initiatives, and public transportation improvements. With a background in urban planning, she brings practical solutions to complex city challenges.",
    campaign: {
      slogan: "Building a Better Tomorrow, Together",
      website: "https://sarahjohnson2026.com",
      email: "contact@sarahjohnson2026.com",
    },
    stats: {
      votes: 45230,
      donors: 3450,
      totalRaised: 1250000,
    },
  },
  {
    id: "2",
    name: "Michael Chen",
    party: "Republican Party",
    position: "Mayor",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "Michael Chen is a successful business owner with over 20 years of entrepreneurial experience. He advocates for fiscal responsibility, small business growth, and public safety reforms. His platform focuses on economic development and reducing bureaucratic red tape.",
    campaign: {
      slogan: "Prosperity Through Leadership",
      website: "https://michaelchen2026.com",
      email: "info@michaelchen2026.com",
    },
    stats: {
      votes: 42180,
      donors: 2890,
      totalRaised: 1450000,
    },
  },
  {
    id: "3",
    name: "Patricia Rodriguez",
    party: "Independent",
    position: "Mayor",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "Patricia Rodriguez is a community organizer and education advocate who has worked tirelessly to improve public schools and address income inequality. Her grassroots campaign focuses on transparency, community engagement, and social justice.",
    campaign: {
      slogan: "People Over Politics",
      website: "https://patriciarodriguez2026.com",
      email: "hello@patriciarodriguez2026.com",
    },
    stats: {
      votes: 38920,
      donors: 5670,
      totalRaised: 890000,
    },
  },
  {
    id: "4",
    name: "David Thompson",
    party: "Democratic Party",
    position: "City Council District 1",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "David Thompson is a environmental lawyer dedicated to climate action and sustainable development. He has successfully fought for clean water initiatives and protected local parks from development.",
    campaign: {
      slogan: "Green Future for All",
      website: "https://davidthompson2026.com",
      email: "campaign@davidthompson2026.com",
    },
    stats: {
      votes: 12450,
      donors: 1230,
      totalRaised: 340000,
    },
  },
  {
    id: "5",
    name: "Jennifer Martinez",
    party: "Republican Party",
    position: "City Council District 1",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "Jennifer Martinez is a former police officer and community safety advocate. She focuses on neighborhood security, youth programs, and supporting first responders with better resources and training.",
    campaign: {
      slogan: "Safe Streets, Strong Communities",
      website: "https://jennifermartinez2026.com",
      email: "support@jennifermartinez2026.com",
    },
    stats: {
      votes: 11890,
      donors: 980,
      totalRaised: 290000,
    },
  },
  {
    id: "6",
    name: "Robert Kim",
    party: "Democratic Party",
    position: "City Council District 2",
    photo: "/placeholder.svg?height=200&width=200",
    bio: "Robert Kim is a tech entrepreneur and digital equity advocate who believes everyone deserves access to modern technology and high-speed internet. His platform includes smart city initiatives and digital literacy programs.",
    campaign: {
      slogan: "Innovation for Everyone",
      website: "https://robertkim2026.com",
      email: "team@robertkim2026.com",
    },
    stats: {
      votes: 13670,
      donors: 1450,
      totalRaised: 425000,
    },
  },
];

// Mock Votes
export const mockVotes: Vote[] = [
  { id: "v1", candidateId: "1", voterId: "voter001", timestamp: "2026-01-15T08:30:00Z", location: "District 1" },
  { id: "v2", candidateId: "1", voterId: "voter002", timestamp: "2026-01-15T08:35:00Z", location: "District 2" },
  { id: "v3", candidateId: "2", voterId: "voter003", timestamp: "2026-01-15T08:40:00Z", location: "District 1" },
  { id: "v4", candidateId: "1", voterId: "voter004", timestamp: "2026-01-15T09:00:00Z", location: "District 3" },
  { id: "v5", candidateId: "3", voterId: "voter005", timestamp: "2026-01-15T09:15:00Z", location: "District 2" },
  { id: "v6", candidateId: "2", voterId: "voter006", timestamp: "2026-01-15T09:30:00Z", location: "District 1" },
  { id: "v7", candidateId: "1", voterId: "voter007", timestamp: "2026-01-15T09:45:00Z", location: "District 4" },
  { id: "v8", candidateId: "3", voterId: "voter008", timestamp: "2026-01-15T10:00:00Z", location: "District 3" },
  { id: "v9", candidateId: "2", voterId: "voter009", timestamp: "2026-01-15T10:15:00Z", location: "District 2" },
  { id: "v10", candidateId: "1", voterId: "voter010", timestamp: "2026-01-15T10:30:00Z", location: "District 1" },
  { id: "v11", candidateId: "4", voterId: "voter011", timestamp: "2026-01-15T10:45:00Z", location: "District 1" },
  { id: "v12", candidateId: "5", voterId: "voter012", timestamp: "2026-01-15T11:00:00Z", location: "District 1" },
  { id: "v13", candidateId: "4", voterId: "voter013", timestamp: "2026-01-15T11:15:00Z", location: "District 1" },
  { id: "v14", candidateId: "6", voterId: "voter014", timestamp: "2026-01-15T11:30:00Z", location: "District 2" },
  { id: "v15", candidateId: "6", voterId: "voter015", timestamp: "2026-01-15T11:45:00Z", location: "District 2" },
];

// Mock Donors
export const mockDonors: Donor[] = [
  {
    id: "d1",
    name: "Alice Williams",
    email: "alice.williams@email.com",
    candidateId: "1",
    amount: 500,
    date: "2025-12-01",
    recurring: true,
  },
  {
    id: "d2",
    name: "Bob Anderson",
    email: "bob.anderson@email.com",
    candidateId: "1",
    amount: 250,
    date: "2025-12-05",
    recurring: false,
  },
  {
    id: "d3",
    name: "Carol Davis",
    email: "carol.davis@email.com",
    candidateId: "2",
    amount: 1000,
    date: "2025-12-10",
    recurring: true,
  },
  {
    id: "d4",
    name: "Daniel Brown",
    email: "daniel.brown@email.com",
    candidateId: "2",
    amount: 750,
    date: "2025-12-15",
    recurring: false,
  },
  {
    id: "d5",
    name: "Emma Wilson",
    email: "emma.wilson@email.com",
    candidateId: "3",
    amount: 100,
    date: "2025-12-20",
    recurring: true,
  },
  {
    id: "d6",
    name: "Frank Miller",
    email: "frank.miller@email.com",
    candidateId: "3",
    amount: 50,
    date: "2025-12-22",
    recurring: true,
  },
  {
    id: "d7",
    name: "Grace Taylor",
    email: "grace.taylor@email.com",
    candidateId: "1",
    amount: 2500,
    date: "2026-01-05",
    recurring: false,
  },
  {
    id: "d8",
    name: "Henry Moore",
    email: "henry.moore@email.com",
    candidateId: "2",
    amount: 500,
    date: "2026-01-08",
    recurring: true,
  },
  {
    id: "d9",
    name: "Iris Jackson",
    email: "iris.jackson@email.com",
    candidateId: "3",
    amount: 150,
    date: "2026-01-10",
    recurring: false,
  },
  {
    id: "d10",
    name: "Jack White",
    email: "jack.white@email.com",
    candidateId: "4",
    amount: 300,
    date: "2026-01-12",
    recurring: true,
  },
  {
    id: "d11",
    name: "Kate Harris",
    email: "kate.harris@email.com",
    candidateId: "4",
    amount: 200,
    date: "2026-01-14",
    recurring: false,
  },
  {
    id: "d12",
    name: "Leo Martin",
    email: "leo.martin@email.com",
    candidateId: "5",
    amount: 400,
    date: "2026-01-16",
    recurring: true,
  },
  {
    id: "d13",
    name: "Maya Thompson",
    email: "maya.thompson@email.com",
    candidateId: "5",
    amount: 250,
    date: "2026-01-18",
    recurring: false,
  },
  {
    id: "d14",
    name: "Nathan Garcia",
    email: "nathan.garcia@email.com",
    candidateId: "6",
    amount: 600,
    date: "2026-01-20",
    recurring: true,
  },
  {
    id: "d15",
    name: "Olivia Martinez",
    email: "olivia.martinez@email.com",
    candidateId: "6",
    amount: 350,
    date: "2026-01-22",
    recurring: false,
  },
  {
    id: "d16",
    name: "Paul Robinson",
    email: "paul.robinson@email.com",
    candidateId: "1",
    amount: 1500,
    date: "2026-01-23",
    recurring: false,
  },
  {
    id: "d17",
    name: "Quinn Lee",
    email: "quinn.lee@email.com",
    candidateId: "2",
    amount: 800,
    date: "2026-01-24",
    recurring: true,
  },
  {
    id: "d18",
    name: "Rachel Clark",
    email: "rachel.clark@email.com",
    candidateId: "3",
    amount: 125,
    date: "2026-01-25",
    recurring: true,
  },
];
