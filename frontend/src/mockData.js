// Mock data for Chennai One clone

export const transportModes = [
  { id: 'bus', name: 'MTC Bus', icon: 'Bus', color: '#E63946' },
  { id: 'metro', name: 'Metro Rail', icon: 'Train', color: '#F77F00' },
  { id: 'train', name: 'Suburban Train', icon: 'TrainFront', color: '#06A77D' },
  { id: 'auto', name: 'Auto', icon: 'Bike', color: '#2A9D8F' },
  { id: 'cab', name: 'Cab', icon: 'Car', color: '#264653' }
];

export const popularRoutes = [
  { from: 'Chennai Central', to: 'T Nagar', mode: 'metro', duration: '25 min' },
  { from: 'Egmore', to: 'Guindy', mode: 'bus', duration: '35 min' },
  { from: 'Tambaram', to: 'Beach', mode: 'train', duration: '45 min' },
  { from: 'Anna Nagar', to: 'Adyar', mode: 'cab', duration: '40 min' }
];

export const locations = [
  'Chennai Central',
  'Egmore',
  'T Nagar',
  'Guindy',
  'Tambaram',
  'Anna Nagar',
  'Adyar',
  'Velachery',
  'OMR',
  'Beach Station',
  'Koyambedu',
  'Porur',
  'Chrompet',
  'Mylapore',
  'Nungambakkam'
];

export const mockRoutes = [
  {
    id: 1,
    modes: ['metro'],
    duration: '25 min',
    fare: 40,
    steps: [
      { mode: 'metro', from: 'Chennai Central', to: 'T Nagar', duration: '25 min', fare: 40 }
    ],
    recommended: true
  },
  {
    id: 2,
    modes: ['bus'],
    duration: '35 min',
    fare: 25,
    steps: [
      { mode: 'bus', from: 'Chennai Central', to: 'T Nagar', route: '21G', duration: '35 min', fare: 25 }
    ]
  },
  {
    id: 3,
    modes: ['metro', 'bus'],
    duration: '30 min',
    fare: 50,
    steps: [
      { mode: 'metro', from: 'Chennai Central', to: 'Egmore', duration: '8 min', fare: 20 },
      { mode: 'bus', from: 'Egmore', to: 'T Nagar', route: '5C', duration: '22 min', fare: 30 }
    ]
  }
];

export const mockTickets = [
  {
    id: 'TKT001',
    date: '2025-01-24',
    time: '10:30 AM',
    from: 'Chennai Central',
    to: 'T Nagar',
    mode: 'metro',
    fare: 40,
    status: 'active',
    qrCode: 'QR001'
  },
  {
    id: 'TKT002',
    date: '2025-01-23',
    time: '05:15 PM',
    from: 'Egmore',
    to: 'Guindy',
    mode: 'bus',
    fare: 25,
    status: 'completed',
    qrCode: 'QR002'
  }
];

export const liveTracking = [
  {
    id: 'BUS123',
    route: '21G',
    currentStop: 'Egmore',
    nextStop: 'Nungambakkam',
    eta: '5 min',
    occupancy: 'moderate'
  },
  {
    id: 'METRO456',
    line: 'Blue Line',
    currentStation: 'Chennai Central',
    nextStation: 'High Court',
    eta: '3 min',
    occupancy: 'high'
  }
];

export const smartServices = [
  { id: 1, name: 'Property Tax', icon: 'Home', color: '#E63946' },
  { id: 2, name: 'Water Bill', icon: 'Droplet', color: '#06A77D' },
  { id: 3, name: 'Electricity Bill', icon: 'Zap', color: '#F77F00' },
  { id: 4, name: 'Parking Fee', icon: 'ParkingCircle', color: '#2A9D8F' }
];

export const offers = [
  {
    id: 1,
    title: 'Re 1 Ticket Offer',
    description: 'Book any single journey for just ₹1',
    validTill: '2025-02-28',
    termsApply: true
  },
  {
    id: 2,
    title: 'Weekend Pass',
    description: 'Unlimited travel on weekends for ₹99',
    validTill: '2025-01-31',
    termsApply: true
  }
];