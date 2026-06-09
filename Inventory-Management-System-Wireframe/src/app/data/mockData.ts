// Mock data for the application
export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  supplier: string;
  unitPrice: number;
  currentStock: number;
  lowStockThreshold: number;
  reorderLevel: number;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'IN' | 'OUT';
  quantity: number;
  reference: string;
  note: string;
  date: string;
  user: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'stock_keeper' | 'guest';
  status: 'active' | 'inactive';
}

export const mockProducts: Product[] = [
  {
    id: '1',
    sku: 'LAP-001',
    name: 'Dell Laptop XPS 13',
    category: 'Electronics',
    supplier: 'Tech Suppliers Inc',
    unitPrice: 1200,
    currentStock: 15,
    lowStockThreshold: 10,
    reorderLevel: 20,
  },
  {
    id: '2',
    sku: 'MOU-002',
    name: 'Logitech Wireless Mouse',
    category: 'Accessories',
    supplier: 'Office Supplies Co',
    unitPrice: 25,
    currentStock: 5,
    lowStockThreshold: 15,
    reorderLevel: 30,
  },
  {
    id: '3',
    sku: 'KEY-003',
    name: 'Mechanical Keyboard RGB',
    category: 'Accessories',
    supplier: 'Tech Suppliers Inc',
    unitPrice: 80,
    currentStock: 8,
    lowStockThreshold: 10,
    reorderLevel: 20,
  },
  {
    id: '4',
    sku: 'MON-004',
    name: 'Samsung 27" Monitor',
    category: 'Electronics',
    supplier: 'Display World',
    unitPrice: 350,
    currentStock: 25,
    lowStockThreshold: 5,
    reorderLevel: 10,
  },
  {
    id: '5',
    sku: 'HDP-005',
    name: 'Sony Wireless Headphones',
    category: 'Audio',
    supplier: 'Audio Pro Ltd',
    unitPrice: 150,
    currentStock: 3,
    lowStockThreshold: 8,
    reorderLevel: 15,
  },
  {
    id: '6',
    sku: 'USB-006',
    name: 'USB-C Cable 2m',
    category: 'Accessories',
    supplier: 'Office Supplies Co',
    unitPrice: 12,
    currentStock: 50,
    lowStockThreshold: 20,
    reorderLevel: 40,
  },
  {
    id: '7',
    sku: 'WEB-007',
    name: 'HD Webcam 1080p',
    category: 'Electronics',
    supplier: 'Tech Suppliers Inc',
    unitPrice: 75,
    currentStock: 12,
    lowStockThreshold: 10,
    reorderLevel: 15,
  },
  {
    id: '8',
    sku: 'CHA-008',
    name: 'Office Chair Ergonomic',
    category: 'Furniture',
    supplier: 'Furniture Plus',
    unitPrice: 280,
    currentStock: 7,
    lowStockThreshold: 5,
    reorderLevel: 10,
  },
];

export const mockStockMovements: StockMovement[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Dell Laptop XPS 13',
    type: 'IN',
    quantity: 10,
    reference: 'PO-2024-001',
    note: 'Quarterly stock replenishment',
    date: '2026-06-08',
    user: 'John Doe',
  },
  {
    id: '2',
    productId: '2',
    productName: 'Logitech Wireless Mouse',
    type: 'OUT',
    quantity: 15,
    reference: 'SO-2024-045',
    note: 'Corporate order for new employees',
    date: '2026-06-07',
    user: 'Jane Smith',
  },
  {
    id: '3',
    productId: '3',
    productName: 'Mechanical Keyboard RGB',
    type: 'IN',
    quantity: 20,
    reference: 'PO-2024-002',
    note: 'New product line addition',
    date: '2026-06-06',
    user: 'John Doe',
  },
  {
    id: '4',
    productId: '5',
    productName: 'Sony Wireless Headphones',
    type: 'OUT',
    quantity: 8,
    reference: 'SO-2024-046',
    note: 'Sales to customer ABC Corp',
    date: '2026-06-05',
    user: 'Jane Smith',
  },
  {
    id: '5',
    productId: '4',
    productName: 'Samsung 27" Monitor',
    type: 'IN',
    quantity: 15,
    reference: 'PO-2024-003',
    note: 'Stock replenishment',
    date: '2026-06-04',
    user: 'John Doe',
  },
];

export const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Tech Suppliers Inc',
    contactPerson: 'Michael Johnson',
    email: 'michael@techsuppliers.com',
    phone: '+1-555-0101',
    address: '123 Tech Street, Silicon Valley, CA 94025',
  },
  {
    id: '2',
    name: 'Office Supplies Co',
    contactPerson: 'Sarah Williams',
    email: 'sarah@officesupplies.com',
    phone: '+1-555-0202',
    address: '456 Office Ave, New York, NY 10001',
  },
  {
    id: '3',
    name: 'Display World',
    contactPerson: 'David Brown',
    email: 'david@displayworld.com',
    phone: '+1-555-0303',
    address: '789 Display Blvd, Los Angeles, CA 90001',
  },
  {
    id: '4',
    name: 'Audio Pro Ltd',
    contactPerson: 'Emily Davis',
    email: 'emily@audiopro.com',
    phone: '+1-555-0404',
    address: '321 Audio Lane, Austin, TX 78701',
  },
  {
    id: '5',
    name: 'Furniture Plus',
    contactPerson: 'Robert Wilson',
    email: 'robert@furnitureplus.com',
    phone: '+1-555-0505',
    address: '654 Furniture Road, Chicago, IL 60601',
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@inventory.com',
    role: 'admin',
    status: 'active',
  },
  {
    id: '2',
    username: 'john_doe',
    email: 'john@inventory.com',
    role: 'stock_keeper',
    status: 'active',
  },
  {
    id: '3',
    username: 'jane_smith',
    email: 'jane@inventory.com',
    role: 'stock_keeper',
    status: 'active',
  },
  {
    id: '4',
    username: 'guest_user',
    email: 'guest@inventory.com',
    role: 'guest',
    status: 'active',
  },
];

export const categories = [
  'Electronics',
  'Accessories',
  'Audio',
  'Furniture',
  'Office Supplies',
];
