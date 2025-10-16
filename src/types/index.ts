export type AppointmentType = 'checkup' | 'consultation' | 'follow-up' | 'procedure';

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export type Specialty = 'cardiology' | 'pediatrics' | 'general-practice' | 'orthopedics' | 'dermatology';

export interface TimeRange {
  start: string; // "HH:MM" format (e.g., "09:00")
  end: string;   // "HH:MM" format (e.g., "17:00")
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty | string;
  email: string;
  phone: string;
  workingHours: Partial<Record<DayOfWeek, TimeRange>>;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string; // "YYYY-MM-DD" format
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  startTime: string; // ISO 8601 format
  endTime: string;   // ISO 8601 format
  type: AppointmentType;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
}

export interface TimeSlot {
  start: Date;
  end: Date;
}
