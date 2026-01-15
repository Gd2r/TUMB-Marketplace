import { create } from 'zustand';
import { User, Listing, Order, Report, mockUsers, mockListings, mockOrders, mockReports } from '../data/mock';

export const getFullName = (user: User) => `${user.firstName} ${user.lastName}`;

interface AppState {
  sessionUserId: string | null;
  users: User[];
  listings: Listing[];
  orders: Order[];
  reports: Report[];
  
  // Selectors
  sessionUser: () => User | null;
  isLoggedIn: () => boolean;
  isAdmin: () => boolean;

  // AUTH
  setCurrentUser: (user: User | null) => void;
  logout: () => void;

  // USERS
  toggleAdmin: (userId: string, isAdmin: boolean) => void;
  suspendUser: (userId: string) => void;
  activateUser: (userId: string) => void;
  removeUser: (userId: string) => void;
  updateUserProfile: (userId: string, updates: Partial<Pick<User, 'firstName' | 'lastName' | 'collegeId' | 'avatarUri'>>) => void;
  updateMyProfile: (updates: Partial<Pick<User, 'firstName' | 'lastName' | 'collegeId' | 'avatarUri'>>) => void;
  togglePreference: (key: 'notifications' | 'orderUpdates', value: boolean) => void;

  // LISTINGS
  createListing: (listing: Omit<Listing, 'id' | 'createdAt' | 'status' | 'sellerId' | 'currency'>) => void;
  updateListing: (id: string, updates: Partial<Listing>) => void;
  deleteListing: (id: string) => void;
  restoreListing: (id: string) => void;
  getListingsBySeller: (sellerId: string) => Listing[];

  // ORDERS
  createOrder: (listingId: string, note?: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrdersByBuyer: (buyerId: string) => Order[];

  // REPORTS
  createReport: (listingId: string, reason: string) => void;
  resolveReport: (reportId: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  sessionUserId: '1', // Default to Ahmed Al-Harbi (admin)
  users: mockUsers,
  listings: mockListings,
  orders: mockOrders,
  reports: mockReports,

  sessionUser: () => get().users.find(u => u.id === get().sessionUserId) || null,
  isLoggedIn: () => !!get().sessionUserId,
  isAdmin: () => !!get().sessionUser()?.isAdmin,

  setCurrentUser: (user) => set({ sessionUserId: user ? user.id : null }),
  logout: () => set({ sessionUserId: null }),

  toggleAdmin: (userId, isAdmin) => set((state) => ({
    users: state.users.map(u => u.id === userId ? { ...u, isAdmin } : u)
  })),
  suspendUser: (userId) => set((state) => ({
    users: state.users.map(u => u.id === userId ? { ...u, status: 'suspended' } : u)
  })),
  activateUser: (userId) => set((state) => ({
    users: state.users.map(u => u.id === userId ? { ...u, status: 'active' } : u)
  })),
  removeUser: (userId) => set((state) => ({
    users: state.users.filter(u => u.id !== userId),
    listings: state.listings.map(l => l.sellerId === userId ? { ...l, status: 'REMOVED' } : l)
  })),
  updateUserProfile: (userId, updates) => set((state) => ({
    users: state.users.map(u => u.id === userId ? { ...u, ...updates } : u)
  })),
  updateMyProfile: (updates) => {
    const sessionUserId = get().sessionUserId;
    if (sessionUserId) {
      get().updateUserProfile(sessionUserId, updates);
    }
  },
  togglePreference: (key, value) => set((state) => ({
    users: state.users.map(u => {
      if (u.id === state.sessionUserId) {
        return {
          ...u,
          preferences: { ...u.preferences, [key]: value } as User['preferences']
        };
      }
      return u;
    })
  })),

  createListing: (params) => set((state) => {
    const sellerId = state.sessionUserId;
    if (!sellerId) return state;
    const newListing: Listing = {
      ...params,
      id: Math.floor(Math.random() * 100000).toString(),
      createdAt: Date.now(),
      status: 'ACTIVE',
      sellerId,
      currency: 'SAR'
    };
    return { listings: [...state.listings, newListing] };
  }),
  updateListing: (id, updates) => set((state) => ({
    listings: state.listings.map((l) => (l.id === id ? { ...l, ...updates } : l))
  })),
  deleteListing: (id) => set((state) => ({
    listings: state.listings.map((l) => (l.id === id ? { ...l, status: 'REMOVED' } : l))
  })),
  restoreListing: (id) => set((state) => ({
    listings: state.listings.map((l) => (l.id === id ? { ...l, status: 'ACTIVE' } : l))
  })),
  getListingsBySeller: (sellerId) => get().listings.filter(l => l.sellerId === sellerId),

  createOrder: (listingId, note) => set((state) => {
    const buyerId = state.sessionUserId;
    if (!buyerId) return state;
    const newOrder: Order = {
      id: 'O-' + Math.floor(Math.random() * 10000),
      listingId,
      buyerId,
      note,
      status: 'PENDING',
      createdAt: Date.now()
    };
    return { orders: [...state.orders, newOrder] };
  }),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
  })),
  getOrdersByBuyer: (buyerId) => get().orders.filter(o => o.buyerId === buyerId),

  createReport: (listingId, reason) => set((state) => {
    const reporterId = state.sessionUserId;
    if (!reporterId) return state;
    const newReport: Report = {
      id: 'R-' + Math.floor(Math.random() * 10000),
      listingId,
      reporterId,
      reason,
      status: 'OPEN',
      createdAt: Date.now()
    };
    return { reports: [...state.reports, newReport] };
  }),
  resolveReport: (reportId) => set((state) => ({
    reports: state.reports.map(r => r.id === reportId ? { ...r, status: 'RESOLVED' } : r)
  }))
}));
