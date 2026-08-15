export interface User {

  uid: string;

  firstName: string;

  lastName: string;

  email: string;

  phone?: string;

  photoURL?: string

  isOnline: boolean;
  
  createdAt: Date;

  updatedAt: Date;

  lastSeen: Date;

  status?: 'active' | 'suspended';

}