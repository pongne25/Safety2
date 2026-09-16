export interface Contact {

  id: string;

  userId?: string; 

  ownerId: string;

  fullName: string;

  phone: string;

  email?: string; 

  relationship: string;

  priority: number;

  receiveAlerts: boolean;

  photoURL?: string;

  createdAt: Date;

}