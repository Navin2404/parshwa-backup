export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGEMENT' | 'SALES' | 'OPERATIONS';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  phone: string | null;
  avatar: string | null;
  department: string | null;
  designation: string | null;
}

export interface User {
  id: number;
  email: string;
  role: UserRole;
  status: UserStatus;
  profile: UserProfile | null;
  createdAt?: string;
}

export interface AuthUser {
  id: number;
  email: string;
  role: UserRole;
  profile: Pick<UserProfile, 'firstName' | 'lastName' | 'avatar'> | null;
}
