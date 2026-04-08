export const donationsData = [
  {
    id: 'DON-2024-001',
    foodName: 'Fresh Vegetables',
    quantity: '25 kg',
    category: 'Vegetables',
    recipientOrg: 'Hope Community Kitchen',
    recipientContact: 'Sarah Johnson',
    recipientPhone: '+1 (555) 123-4567',
    recipientEmail: 'sarah@hopekitchen.org',
    pickupAddress: '123 Green Street, Downtown',
    deliveryAddress: '456 Hope Avenue, Eastside',
    donationDate: '2024-01-15',
    deliveryDate: '2024-01-16',
    status: 'Delivered',
    peopleFed: 50,
    foodSaved: 25
  },
  {
    id: 'DON-2024-002',
    foodName: 'Bread & Bakery Items',
    quantity: '40 items',
    category: 'Bakery',
    recipientOrg: 'City Food Bank',
    recipientContact: 'Michael Chen',
    recipientPhone: '+1 (555) 234-5678',
    recipientEmail: 'michael@cityfoodbank.org',
    pickupAddress: '789 Baker Street, Midtown',
    deliveryAddress: '321 Bank Road, Westside',
    donationDate: '2024-01-14',
    deliveryDate: '2024-01-15',
    status: 'Delivered',
    peopleFed: 80,
    foodSaved: 15
  },
  {
    id: 'DON-2024-003',
    foodName: 'Canned Goods',
    quantity: '50 cans',
    category: 'Canned',
    recipientOrg: 'Shelter Home Foundation',
    recipientContact: 'Emily Rodriguez',
    recipientPhone: '+1 (555) 345-6789',
    recipientEmail: 'emily@shelterhome.org',
    pickupAddress: '456 Market Street, Uptown',
    deliveryAddress: '789 Shelter Lane, Northside',
    donationDate: '2024-01-13',
    deliveryDate: null,
    status: 'Pending',
    peopleFed: 0,
    foodSaved: 30
  },
  {
    id: 'DON-2024-004',
    foodName: 'Dairy Products',
    quantity: '30 liters',
    category: 'Dairy',
    recipientOrg: 'Hope Community Kitchen',
    recipientContact: 'Sarah Johnson',
    recipientPhone: '+1 (555) 123-4567',
    recipientEmail: 'sarah@hopekitchen.org',
    pickupAddress: '234 Farm Road, Countryside',
    deliveryAddress: '456 Hope Avenue, Eastside',
    donationDate: '2024-01-12',
    deliveryDate: '2024-01-13',
    status: 'Delivered',
    peopleFed: 60,
    foodSaved: 30
  },
  {
    id: 'DON-2024-005',
    foodName: 'Fresh Fruits',
    quantity: '35 kg',
    category: 'Fruits',
    recipientOrg: 'Community Care Center',
    recipientContact: 'David Williams',
    recipientPhone: '+1 (555) 456-7890',
    recipientEmail: 'david@communitycare.org',
    pickupAddress: '567 Orchard Lane, Suburbs',
    deliveryAddress: '890 Care Street, Downtown',
    donationDate: '2024-01-11',
    deliveryDate: '2024-01-12',
    status: 'Delivered',
    peopleFed: 70,
    foodSaved: 35
  }
];

export const recipientsData = [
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
    lastDelivery: '2024-01-16'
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
    lastDelivery: '2024-01-15'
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
    lastDelivery: '2024-01-13'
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
    lastDelivery: '2024-01-12'
  }
];

export const activityLogs = [
  {
    id: 'LOG-001',
    userId: 'USR-001',
    userRole: 'donor',
    userName: 'John Doe',
    action: 'Donation Created',
    entity: 'DON-2024-001',
    timestamp: '2024-01-15T10:30:00',
    status: 'Success'
  },
  {
    id: 'LOG-002',
    userId: 'USR-002',
    userRole: 'admin',
    userName: 'Admin User',
    action: 'Donation Approved',
    entity: 'DON-2024-001',
    timestamp: '2024-01-15T11:00:00',
    status: 'Success'
  },
  {
    id: 'LOG-003',
    userId: 'USR-003',
    userRole: 'recipient',
    userName: 'Sarah Johnson',
    action: 'Request Created',
    entity: 'REQ-2024-001',
    timestamp: '2024-01-15T09:00:00',
    status: 'Success'
  },
  {
    id: 'LOG-004',
    userId: 'USR-001',
    userRole: 'donor',
    userName: 'John Doe',
    action: 'Donation Delivered',
    entity: 'DON-2024-001',
    timestamp: '2024-01-16T14:30:00',
    status: 'Success'
  },
  {
    id: 'LOG-005',
    userId: 'USR-004',
    userRole: 'analyst',
    userName: 'Data Analyst',
    action: 'Report Generated',
    entity: 'RPT-2024-001',
    timestamp: '2024-01-16T16:00:00',
    status: 'Success'
  }
];
