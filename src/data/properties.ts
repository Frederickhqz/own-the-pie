export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  units: number;
  purchasePrice: number;
  targetAnnualYield: number;
  status: 'scouting' | 'funding' | 'live' | 'sold';
  imageUrl: string;
  description: string;
  fundedAmount: number;
  monthlyRent: number;
  monthlyExpenses: number;
}

export const properties: Property[] = [
  {
    id: '1',
    name: 'Sunset View Apartments',
    address: '1234 Sunset Blvd',
    city: 'Phoenix',
    state: 'AZ',
    units: 24,
    purchasePrice: 2400000,
    targetAnnualYield: 8.5,
    status: 'funding',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    description: '24-unit multi-family complex in growing Phoenix submarket. Recently renovated with new HVAC and appliances.',
    fundedAmount: 960000,
    monthlyRent: 36000,
    monthlyExpenses: 12000,
  },
  {
    id: '2',
    name: 'Maple Grove Residences',
    address: '567 Maple Street',
    city: 'Atlanta',
    state: 'GA',
    units: 18,
    purchasePrice: 1800000,
    targetAnnualYield: 7.2,
    status: 'live',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    description: '18-unit garden-style community with strong occupancy history. Excellent cash flow property.',
    fundedAmount: 1800000,
    monthlyRent: 27000,
    monthlyExpenses: 9000,
  },
  {
    id: '3',
    name: 'Harbor Point Commons',
    address: '890 Harbor Drive',
    city: 'Tampa',
    state: 'FL',
    units: 32,
    purchasePrice: 3500000,
    targetAnnualYield: 9.1,
    status: 'scouting',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    description: '32-unit waterfront property in prime Tampa location. High demand area with strong rental growth potential.',
    fundedAmount: 0,
    monthlyRent: 48000,
    monthlyExpenses: 16000,
  },
];

export const mockPortfolio = {
  totalInvested: 25000,
  totalSlices: 250,
  monthlyEarnings: 187.5,
  properties: [
    { propertyId: '2', slices: 250, monthlyEarnings: 187.5 },
  ],
};

export const mockDistributions = [
  { propertyId: '2', month: 'Jan 2026', amount: 187.5 },
  { propertyId: '2', month: 'Dec 2025', amount: 187.5 },
  { propertyId: '2', month: 'Nov 2025', amount: 175.0 },
  { propertyId: '2', month: 'Oct 2025', amount: 187.5 },
];