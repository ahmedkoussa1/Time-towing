export type UserRole = 'CUSTOMER' | 'EMPLOYEE' | 'ADMIN';
export type QuoteStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'COMPLETED' | 'CANCELLED';
export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type ContactStatus = 'NEW' | 'READ' | 'REPLIED';

export interface SessionPayload {
  id: string;
  email: string;
  role: string;
  fullName: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  roles?: UserRole[];
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  active: boolean;
}

export interface QuoteData {
  id: string;
  customerName: string;
  customerPhone: string;
  vehicleYear?: number;
  vehicleMake: string;
  vehicleModel: string;
  pickupAddress: string;
  city: string;
  status: QuoteStatus;
  estimatedPrice: number;
  createdAt: Date;
}
