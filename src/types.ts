export interface User {
  id: string;
  email: string;
  name: string;
  is_doctor: boolean;
  avatar_url: string;
}

export interface DoctorMeta {
  user_id: string;
  license_id: string;
  specialty: string;a
  travel_radius: number;
  base_fee: number;
  rating: number;
  experience: number;
  is_online: boolean;
  lat: number;
  lng: number;
}

export type DoctorProfile = User & DoctorMeta;

export type AppointmentStatus = 'pending' | 'assigned' | 'completed';

export interface Appointment {
  id: string;
  patient_id: string;
  service_type: string;
  price: number;
  status: AppointmentStatus;
  scheduled_at: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  patient_address: string;
  doctor_name?: string;
  doctor_contact?: string;
  doctor_eta?: string;
  created_at: string;
  is_new: boolean;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string;
  created_at: string;
}

export interface Career {
  id: string;
  title: string;
  requirements: string;
  is_active: boolean;
  created_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
}

export interface Doctor {
  id: string;
  name: string;
  speciality: string;
  photo_url: string;
  created_at: string;
}
