export enum UserRole {
  ADMIN = 'ADMIN',
  GUEST = 'GUEST',
  HOST = 'HOST'
}

export enum Privacy {
  PUBLIC = 'PUBLIC',
  PRIVATE = 'PRIVATE'
}

export interface User {
  id: number;
  email: string;
  fullName: string;
  phoneNumber?: string;
  role: UserRole;
}

export interface MemoryImage {
  id: number;
  url: string;
  publicId: string;
  createdAt: string;
  dateTaken?: string;
  latitude?: number;
  longitude?: number;
}

export interface Memory {
  id: number;
  title: string;
  content: string;
  memoryDate: string;
  address: string;
  city: string;
  country: string;
  privacy: Privacy;
  host: User;
  images: MemoryImage[];
  commentsCount?: number;
}

export interface Comment {
  id: number;
  content: string;
  user: User;
  fullName?: string;
  createAt: string;
  replies: Comment[];
}
