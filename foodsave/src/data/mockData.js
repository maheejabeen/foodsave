// Initial seed data
const initialDonations = [
  {
    id: 'DON-2024-001',
    foodName: 'Organic Hydroponic Greens & Lettuce',
    quantity: '25 kg',
    numericQuantity: 25,
    category: 'Vegetables',
    donorName: 'Green Valley Farms',
    donorId: 'USR-001',
    recipientOrg: 'Hope Community Kitchen',
    recipientContact: 'Sarah Johnson',
    recipientPhone: '+1 (555) 123-4567',
    recipientEmail: 'sarah@hopekitchen.org',
    pickupAddress: '123 Green Street, Downtown',
    deliveryAddress: '456 Hope Avenue, Eastside',
    donationDate: '2024-01-15',
    expiryDate: '2024-01-20',
    status: 'DELIVERED',
    dietary: ['Organic', 'Vegan', 'Gluten-Free'],
    storageType: 'Refrigerated',
    peopleFed: 50,
    foodSaved: 25,
    co2OffsetKg: 62.5,
    notes: 'Harvested this morning. Packed in temperature-controlled crates.',
  },
  {
    id: 'DON-2024-002',
    foodName: 'Artisan Sourdough & Croissant Assortment',
    quantity: '40 items',
    numericQuantity: 15,
    category: 'Bakery',
    donorName: 'Boulangerie Moderne',
    donorId: 'USR-001',
    recipientOrg: 'City Food Bank',
    recipientContact: 'Michael Chen',
    recipientPhone: '+1 (555) 234-5678',
    recipientEmail: 'michael@cityfoodbank.org',
    pickupAddress: '789 Baker Street, Midtown',
    deliveryAddress: '321 Bank Road, Westside',
    donationDate: '2024-01-14',
    expiryDate: '2024-01-17',
    status: 'DELIVERED',
    dietary: ['Vegetarian'],
    storageType: 'Dry Storage',
    peopleFed: 80,
    foodSaved: 15,
    co2OffsetKg: 37.5,
    notes: 'Freshly baked surplus from weekend orders.',
  },
  {
    id: 'DON-2024-003',
    foodName: 'Premium Canned Beans & Organic Soup',
    quantity: '50 cans',
    numericQuantity: 30,
    category: 'Canned Goods',
    donorName: 'Metro Supermarket',
    donorId: 'USR-001',
    recipientOrg: 'Shelter Home Foundation',
    recipientContact: 'Emily Rodriguez',
    recipientPhone: '+1 (555) 345-6789',
    recipientEmail: 'emily@shelterhome.org',
    pickupAddress: '456 Market Street, Uptown',
    deliveryAddress: '789 Shelter Lane, Northside',
    donationDate: '2024-01-13',
    expiryDate: '2024-06-30',
    status: 'AVAILABLE',
    dietary: ['High Protein', 'Gluten-Free'],
    storageType: 'Shelf Stable',
    peopleFed: 60,
    foodSaved: 30,
    co2OffsetKg: 75.0,
    notes: 'Surplus inventory, brand new and factory sealed.',
  },
  {
    id: 'DON-2024-004',
    foodName: 'Farm Fresh Whole Milk & Artisan Cheese',
    quantity: '30 liters',
    numericQuantity: 30,
    category: 'Dairy',
    donorName: 'Sunny Meadow Dairy',
    donorId: 'USR-001',
    recipientOrg: 'Hope Community Kitchen',
    recipientContact: 'Sarah Johnson',
    recipientPhone: '+1 (555) 123-4567',
    recipientEmail: 'sarah@hopekitchen.org',
    pickupAddress: '234 Farm Road, Countryside',
    deliveryAddress: '456 Hope Avenue, Eastside',
    donationDate: '2024-01-12',
    expiryDate: '2024-01-19',
    status: 'DELIVERED',
    dietary: ['Vegetarian', 'Nut-Free'],
    storageType: 'Refrigerated',
    peopleFed: 60,
    foodSaved: 30,
    co2OffsetKg: 75.0,
    notes: 'Cold chain strictly maintained.',
  },
  {
    id: 'DON-2024-005',
    foodName: 'Seasonal Orchard Apples & Citrus Medley',
    quantity: '35 kg',
    numericQuantity: 35,
    category: 'Fruits',
    donorName: 'Sunrise Orchards',
    donorId: 'USR-001',
    recipientOrg: 'Community Care Center',
    recipientContact: 'David Williams',
    recipientPhone: '+1 (555) 456-7890',
    recipientEmail: 'david@communitycare.org',
    pickupAddress: '567 Orchard Lane, Suburbs',
    deliveryAddress: '890 Care Street, Downtown',
    donationDate: '2024-01-11',
    expiryDate: '2024-01-25',
    status: 'AVAILABLE',
    dietary: ['Organic', 'Vegan'],
    storageType: 'Ambient/Cool',
    peopleFed: 70,
    foodSaved: 35,
    co2OffsetKg: 87.5,
    notes: 'Sweet, crisp and packed in protective cardboard boxes.',
  },
  {
    id: 'DON-2024-006',
    foodName: 'Chef Prepared Hot Lunch Rice Bowls',
    quantity: '45 meal packs',
    numericQuantity: 22,
    category: 'Prepared Meals',
    donorName: 'Grand Hotel Banquet Services',
    donorId: 'USR-001',
    recipientOrg: 'Westside Youth Shelter',
    recipientContact: 'Alex Rivera',
    recipientPhone: '+1 (555) 987-6543',
    recipientEmail: 'alex@westsideshelter.org',
    pickupAddress: '100 Grand Boulevard, City Center',
    deliveryAddress: '55 Pine Street, Westside',
    donationDate: '2024-01-16',
    expiryDate: '2024-01-17',
    status: 'IN_TRANSIT',
    dietary: ['Halal', 'Nut-Free'],
    storageType: 'Insulated Thermal Box',
    peopleFed: 45,
    foodSaved: 22,
    co2OffsetKg: 55.0,
    notes: 'Hot gourmet meal containers prepared within the last 2 hours.',
  },
];

const initialUsers = [
  {
    id: 'USR-001',
    name: 'Elena Rostova',
    email: 'donor@foodsave.org',
    role: 'donor',
    organization: 'Green Valley Organic Farms',
    phone: '+1 (555) 234-8901',
    address: '123 Green Street, Downtown',
    status: 'Active',
    verified: true,
    totalDonations: 72,
    totalWeightKg: 970,
    joinedDate: '2023-08-12',
  },
  {
    id: 'USR-002',
    name: 'Sarah Johnson',
    email: 'recipient@foodsave.org',
    role: 'recipient',
    organization: 'Hope Community Kitchen',
    phone: '+1 (555) 123-4567',
    address: '456 Hope Avenue, Eastside',
    status: 'Active',
    verified: true,
    totalReceived: 45,
    totalWeightKg: 1250,
    joinedDate: '2023-09-01',
  },
  {
    id: 'USR-003',
    name: 'Marcus Sterling',
    email: 'admin@foodsave.org',
    role: 'admin',
    organization: 'FoodSaver Central Ops',
    phone: '+1 (555) 999-0000',
    address: 'HQ Suite 500, Innovation Way',
    status: 'Active',
    verified: true,
    joinedDate: '2023-01-10',
  },
  {
    id: 'USR-004',
    name: 'Dr. Clara Vance',
    email: 'analyst@foodsave.org',
    role: 'analyst',
    organization: 'Global Sustainable Food Initiative',
    phone: '+1 (555) 777-3333',
    address: 'Research Park Bldg 4, Tech District',
    status: 'Active',
    verified: true,
    joinedDate: '2023-04-15',
  },
  {
    id: 'USR-005',
    name: 'Michael Chen',
    email: 'michael@cityfoodbank.org',
    role: 'recipient',
    organization: 'City Food Bank',
    phone: '+1 (555) 234-5678',
    address: '321 Bank Road, Westside',
    status: 'Active',
    verified: true,
    totalReceived: 38,
    totalWeightKg: 980,
    joinedDate: '2023-10-05',
  },
];

const initialRecipients = [
  {
    id: 'REC-001',
    orgName: 'Hope Community Kitchen',
    contactPerson: 'Sarah Johnson',
    email: 'sarah@hopekitchen.org',
    phone: '+1 (555) 123-4567',
    address: '456 Hope Avenue, Eastside',
    totalDonationsReceived: 45,
    totalFoodReceived: '1,250 kg',
    activeRequests: 3,
    capacityPeople: 250,
    verified: true,
    lastDelivery: '2024-01-16',
  },
  {
    id: 'REC-002',
    orgName: 'City Food Bank',
    contactPerson: 'Michael Chen',
    email: 'michael@cityfoodbank.org',
    phone: '+1 (555) 234-5678',
    address: '321 Bank Road, Westside',
    totalDonationsReceived: 38,
    totalFoodReceived: '980 kg',
    activeRequests: 2,
    capacityPeople: 500,
    verified: true,
    lastDelivery: '2024-01-15',
  },
  {
    id: 'REC-003',
    orgName: 'Shelter Home Foundation',
    contactPerson: 'Emily Rodriguez',
    email: 'emily@shelterhome.org',
    phone: '+1 (555) 345-6789',
    address: '789 Shelter Lane, Northside',
    totalDonationsReceived: 52,
    totalFoodReceived: '1,450 kg',
    activeRequests: 5,
    capacityPeople: 180,
    verified: true,
    lastDelivery: '2024-01-13',
  },
  {
    id: 'REC-004',
    orgName: 'Community Care Center',
    contactPerson: 'David Williams',
    email: 'david@communitycare.org',
    phone: '+1 (555) 456-7890',
    address: '890 Care Street, Downtown',
    totalDonationsReceived: 29,
    totalFoodReceived: '750 kg',
    activeRequests: 1,
    capacityPeople: 120,
    verified: true,
    lastDelivery: '2024-01-12',
  },
];

const initialActivityLogs = [
  {
    id: 'LOG-001',
    userId: 'USR-001',
    userRole: 'donor',
    userName: 'Elena Rostova (Green Valley Farms)',
    action: 'Donation Created',
    entity: 'DON-2024-006 (Prepared Meals)',
    timestamp: '2024-01-16T14:30:00',
    status: 'Success',
    details: 'Listed 45 meal packs for pickup with thermal protection requirements.',
  },
  {
    id: 'LOG-002',
    userId: 'USR-003',
    userRole: 'admin',
    userName: 'Marcus Sterling (Admin Ops)',
    action: 'Dispatched Volunteer Courier',
    entity: 'DON-2024-006',
    timestamp: '2024-01-16T14:45:00',
    status: 'Success',
    details: 'Logistics assigned to Courier Unit #4 (ETA 25m).',
  },
  {
    id: 'LOG-003',
    userId: 'USR-002',
    userRole: 'recipient',
    userName: 'Sarah Johnson (Hope Kitchen)',
    action: 'Food Claim Requested',
    entity: 'DON-2024-003 (Canned Goods)',
    timestamp: '2024-01-15T09:15:00',
    status: 'Success',
    details: 'Claimed 50 cans for evening shelter dinner distribution.',
  },
  {
    id: 'LOG-004',
    userId: 'USR-001',
    userRole: 'donor',
    userName: 'Elena Rostova',
    action: 'Donation Completed & Verified',
    entity: 'DON-2024-001',
    timestamp: '2024-01-15T11:00:00',
    status: 'Success',
    details: '25 kg organic vegetables delivered to Hope Community Kitchen.',
  },
  {
    id: 'LOG-005',
    userId: 'USR-004',
    userRole: 'analyst',
    userName: 'Dr. Clara Vance',
    action: 'ESG Compliance Report Exported',
    entity: 'RPT-2024-Q1',
    timestamp: '2024-01-16T16:00:00',
    status: 'Success',
    details: 'Generated city-level food rescue & carbon offset intelligence report.',
  },
];

const initialRequests = [
  {
    id: 'REQ-2024-001',
    recipientName: 'Hope Community Kitchen',
    foodType: 'Vegetables & Fresh Produce',
    quantityNeeded: '50 kg',
    urgency: 'high',
    beneficiaries: 120,
    contactNumber: '+1 (555) 123-4567',
    deliveryAddress: '456 Hope Avenue, Eastside',
    status: 'MATCHED',
    requestDate: '2024-01-15',
    dietaryRestrictions: 'Vegetarian, Halal friendly',
  },
  {
    id: 'REQ-2024-002',
    recipientName: 'City Food Bank',
    foodType: 'Canned Goods & Grains',
    quantityNeeded: '100 items',
    urgency: 'urgent',
    beneficiaries: 250,
    contactNumber: '+1 (555) 234-5678',
    deliveryAddress: '321 Bank Road, Westside',
    status: 'PENDING',
    requestDate: '2024-01-16',
    dietaryRestrictions: 'Non-perishable only',
  },
  {
    id: 'REQ-2024-003',
    recipientName: 'Shelter Home Foundation',
    foodType: 'Bakery & Prepared Meals',
    quantityNeeded: '40 packs',
    urgency: 'normal',
    beneficiaries: 80,
    contactNumber: '+1 (555) 345-6789',
    deliveryAddress: '789 Shelter Lane, Northside',
    status: 'DELIVERED',
    requestDate: '2024-01-14',
    dietaryRestrictions: 'Nut-free',
  },
];

// Helper functions with localStorage persistence
const load = (key, fallback) => {
  try {
    const item = localStorage.getItem(`foodsave_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key, data) => {
  try {
    localStorage.setItem(`foodsave_${key}`, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving to storage', e);
  }
};

// Export active data arrays and mutable reactive helpers
export let donationsData = load('donations', initialDonations);
export let usersData = load('users', initialUsers);
export let recipientsData = load('recipients', initialRecipients);
export let activityLogs = load('activity_logs', initialActivityLogs);
export let requestsData = load('requests', initialRequests);

export const getDonations = () => load('donations', initialDonations);
export const saveDonations = (data) => {
  donationsData = data;
  save('donations', data);
};

export const addDonation = (donation) => {
  const list = getDonations();
  const newDonation = {
    ...donation,
    id: `DON-2024-${String(list.length + 1).padStart(3, '0')}`,
    donationDate: new Date().toISOString().split('T')[0],
    status: 'AVAILABLE',
    peopleFed: Math.round((parseFloat(donation.quantity) || 10) * 2),
    foodSaved: parseFloat(donation.quantity) || 10,
    co2OffsetKg: Math.round((parseFloat(donation.quantity) || 10) * 2.5),
  };
  const updated = [newDonation, ...list];
  saveDonations(updated);

  // Log activity
  addActivityLog({
    userRole: 'donor',
    userName: donation.donorName || 'Registered Donor',
    action: 'Donation Created',
    entity: `${newDonation.id} (${newDonation.foodName})`,
    details: `Listed ${newDonation.quantity} of ${newDonation.category}.`,
  });

  return newDonation;
};

export const updateDonationStatus = (id, newStatus) => {
  const list = getDonations();
  const updated = list.map((item) => (item.id === id ? { ...item, status: newStatus } : item));
  saveDonations(updated);

  addActivityLog({
    userRole: 'admin',
    userName: 'System / Moderator',
    action: `Status Updated to ${newStatus}`,
    entity: id,
    details: `Donation record ${id} state transitioned to ${newStatus}.`,
  });

  return updated;
};

export const getUsers = () => load('users', initialUsers);
export const saveUsers = (data) => {
  usersData = data;
  save('users', data);
};

export const addUser = (user) => {
  const list = getUsers();
  const newUser = {
    ...user,
    id: `USR-${String(list.length + 1).padStart(3, '0')}`,
    joinedDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    verified: true,
  };
  const updated = [newUser, ...list];
  saveUsers(updated);
  return newUser;
};

export const toggleUserStatus = (id) => {
  const list = getUsers();
  const updated = list.map((u) =>
    u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
  );
  saveUsers(updated);
  return updated;
};

export const getRequests = () => load('requests', initialRequests);
export const saveRequests = (data) => {
  requestsData = data;
  save('requests', data);
};

export const addRequest = (req) => {
  const list = getRequests();
  const newReq = {
    ...req,
    id: `REQ-2024-${String(list.length + 1).padStart(3, '0')}`,
    requestDate: new Date().toISOString().split('T')[0],
    status: 'PENDING',
  };
  const updated = [newReq, ...list];
  saveRequests(updated);

  addActivityLog({
    userRole: 'recipient',
    userName: req.recipientName || 'Recipient Organization',
    action: 'Urgent Request Created',
    entity: newReq.id,
    details: `Requested ${newReq.quantityNeeded} of ${newReq.foodType}.`,
  });

  return newReq;
};

export const getActivityLogs = () => load('activity_logs', initialActivityLogs);
export const addActivityLog = (log) => {
  const list = getActivityLogs();
  const newLog = {
    ...log,
    id: `LOG-${String(list.length + 1).padStart(3, '0')}`,
    timestamp: new Date().toISOString(),
    status: 'Success',
  };
  const updated = [newLog, ...list];
  activityLogs = updated;
  save('activity_logs', updated);
  return newLog;
};

export const resetToDefaults = () => {
  localStorage.removeItem('foodsave_donations');
  localStorage.removeItem('foodsave_users');
  localStorage.removeItem('foodsave_recipients');
  localStorage.removeItem('foodsave_activity_logs');
  localStorage.removeItem('foodsave_requests');
  donationsData = initialDonations;
  usersData = initialUsers;
  recipientsData = initialRecipients;
  activityLogs = initialActivityLogs;
  requestsData = initialRequests;
};

export { getStatusBadgeVariant } from '../utils/formatters';

