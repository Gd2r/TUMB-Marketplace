export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  collegeId: string;
  avatarUri?: string;
  isAdmin?: boolean;
  status: 'active' | 'suspended';
  preferences?: {
    notifications: boolean;
    orderUpdates: boolean;
  };
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: 'SAR';
  category: 'Books' | 'Electronics' | 'Lab equipment' | string;
  sellerId: string;
  status: 'ACTIVE' | 'PENDING' | 'REMOVED' | 'SOLD';
  createdAt: number;
  images?: string[];
}

export interface Order {
  id: string;
  listingId: string;
  buyerId: string;
  note?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: number;
}

export interface Report {
  id: string;
  listingId: string;
  reporterId: string;
  reason: string;
  status: 'OPEN' | 'RESOLVED';
  createdAt: number;
}

const now = Date.now();

export const mockUsers: User[] = [
  {
    id: '1',
    firstName: 'Ahmed',
    lastName: 'Al-Harbi',
    email: 'ahmed.alharbi@stu.taibahu.edu.sa',
    collegeId: 'cs_eng',
    avatarUri: 'https://i.pravatar.cc/150?u=1',
    isAdmin: true,
    status: 'active',
    preferences: { notifications: true, orderUpdates: true }
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Saud',
    email: 'sarah.saud@stu.taibahu.edu.sa',
    collegeId: 'medicine',
    avatarUri: 'https://i.pravatar.cc/150?u=2',
    status: 'active'
  },
  {
    id: '3',
    firstName: 'Khalid',
    lastName: 'Ibrahim',
    email: 'khalid.i@stu.taibahu.edu.sa',
    collegeId: 'engineering',
    avatarUri: 'https://i.pravatar.cc/150?u=3',
    status: 'active'
  },
  {
    id: '4',
    firstName: 'Laila',
    lastName: 'Omar',
    email: 'laila.o@stu.taibahu.edu.sa',
    collegeId: 'art_design',
    avatarUri: 'https://i.pravatar.cc/150?u=4',
    status: 'active'
  }
];

export const mockListings: Listing[] = [
  { id: '8821', title: 'Calculus 101 Book', description: 'Barely used book for semester 1.', price: 50, currency: 'SAR', category: 'Books', sellerId: '2', status: 'ACTIVE', createdAt: now - 500000, images: ['https://picsum.photos/400?random=11'] },
  { id: '10293', title: 'Lab Coat (Size M)', description: 'Used but in good condition.', price: 30, currency: 'SAR', category: 'Lab equipment', sellerId: '3', status: 'ACTIVE', createdAt: now - 400000, images: ['https://picsum.photos/400?random=12'] },
  { id: '4892', title: 'iPad Pro 11"', description: 'With Apple Pencil.', price: 800, currency: 'SAR', category: 'Electronics', sellerId: '2', status: 'PENDING', createdAt: now - 300000, images: ['https://picsum.photos/400?random=13'] },
  { id: '5120', title: 'MacBook Pro M2 - Space Gray', description: 'Mint condition.', price: 3500, currency: 'SAR', category: 'Electronics', sellerId: '4', status: 'ACTIVE', createdAt: now - 200000, images: ['https://picsum.photos/400?random=14'] },
  { id: '9021', title: 'Sony WH-1000XM4 Noise Cancelling', description: 'Like new.', price: 850, currency: 'SAR', category: 'Electronics', sellerId: '3', status: 'ACTIVE', createdAt: now - 100000, images: ['https://picsum.photos/400?random=15'] },
];

export const mockOrders: Order[] = [
  { id: 'O-100', listingId: '4892', buyerId: '1', note: 'Can we meet at the library?', status: 'PENDING', createdAt: now - 250000 }
];

export const mockReports: Report[] = [
  { id: 'R-1', listingId: '5120', reporterId: '2', reason: 'Suspiciously low price for an M2.', status: 'OPEN', createdAt: now - 50000 }
];
