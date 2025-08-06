// Données mockées pour le dashboard cashless
export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: 'recharge' | 'purchase';
  timestamp: string;
  merchantName?: string;
  productName?: string;
}

export interface User {
  id: string;
  name: string;
  braceletId: string;
  balance: number;
  email: string;
  qrCode: string;
  lastRecharge: string;
  transactions: Transaction[];
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalTransactions: number;
  totalVolume: number;
  averageRecharge: number;
}

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    userId: 'u1',
    amount: 25,
    type: 'recharge',
    timestamp: '2025-08-06T09:14:32'
  },
  {
    id: 't2',
    userId: 'u1',
    amount: -7.5,
    type: 'purchase',
    timestamp: '2025-08-06T10:23:45',
    merchantName: 'Bar Central',
    productName: 'Boisson'
  },
  {
    id: 't3',
    userId: 'u1',
    amount: -12,
    type: 'purchase',
    timestamp: '2025-08-06T12:45:12',
    merchantName: 'Food Truck Saveurs',
    productName: 'Repas'
  },
  {
    id: 't4',
    userId: 'u2',
    amount: 50,
    type: 'recharge',
    timestamp: '2025-08-06T08:30:22'
  },
  {
    id: 't5',
    userId: 'u2',
    amount: -15,
    type: 'purchase',
    timestamp: '2025-08-06T11:12:45',
    merchantName: 'Stand Merchandise',
    productName: 'T-shirt'
  },
  {
    id: 't6',
    userId: 'u3',
    amount: 30,
    type: 'recharge',
    timestamp: '2025-08-06T09:45:11'
  },
  {
    id: 't7',
    userId: 'u4',
    amount: 45,
    type: 'recharge',
    timestamp: '2025-08-05T16:22:33'
  },
  {
    id: 't8',
    userId: 'u4',
    amount: -8.5,
    type: 'purchase',
    timestamp: '2025-08-06T10:05:17',
    merchantName: 'Bar Central',
    productName: 'Boisson'
  }
];

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Thomas Dupont',
    braceletId: 'RFID-001',
    balance: 5.5,
    email: 'thomas.dupont@email.com',
    qrCode: 'https://example.com/qr/user1',
    lastRecharge: '2025-08-06T09:14:32',
    transactions: mockTransactions.filter(t => t.userId === 'u1')
  },
  {
    id: 'u2',
    name: 'Sophie Martin',
    braceletId: 'RFID-002',
    balance: 35,
    email: 'sophie.martin@email.com',
    qrCode: 'https://example.com/qr/user2',
    lastRecharge: '2025-08-06T08:30:22',
    transactions: mockTransactions.filter(t => t.userId === 'u2')
  },
  {
    id: 'u3',
    name: 'Lucas Bernard',
    braceletId: 'RFID-003',
    balance: 30,
    email: 'lucas.bernard@email.com',
    qrCode: 'https://example.com/qr/user3',
    lastRecharge: '2025-08-06T09:45:11',
    transactions: mockTransactions.filter(t => t.userId === 'u3')
  },
  {
    id: 'u4',
    name: 'Emma Petit',
    braceletId: 'RFID-004',
    balance: 36.5,
    email: 'emma.petit@email.com',
    qrCode: 'https://example.com/qr/user4',
    lastRecharge: '2025-08-05T16:22:33',
    transactions: mockTransactions.filter(t => t.userId === 'u4')
  }
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 234,
  activeUsers: 187,
  totalTransactions: 892,
  totalVolume: 16450,
  averageRecharge: 27.5
};

export const rechargeData = [
  { date: '01/08', amount: 1200 },
  { date: '02/08', amount: 1850 },
  { date: '03/08', amount: 2100 },
  { date: '04/08', amount: 2500 },
  { date: '05/08', amount: 3150 },
  { date: '06/08', amount: 2300 }
];

export const transactionData = [
  { date: '01/08', recharges: 54, achats: 132 },
  { date: '02/08', recharges: 68, achats: 167 },
  { date: '03/08', recharges: 71, achats: 190 },
  { date: '04/08', recharges: 85, achats: 214 },
  { date: '05/08', recharges: 102, achats: 253 },
  { date: '06/08', recharges: 79, achats: 198 }
];

export const merchantData = [
  { name: 'Bar Central', value: 3245 },
  { name: 'Food Court', value: 4520 },
  { name: 'Merchandise', value: 2830 },
  { name: 'Activités', value: 1850 },
  { name: 'Autres', value: 980 }
];
