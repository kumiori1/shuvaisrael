export type Language = 'en' | 'he' | 'fr';

export interface PrayerTime {
  day: string;
  services: {
    name: string;
    time: string;
  }[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  image?: string;
}

export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  guests: number;
  message?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}