import { doctors, patients, appointments } from '@/data/mockData';
import { Doctor, Patient, Appointment } from '@/types';
import { isSameDay, startOfWeek, endOfWeek, isWithinInterval } from 'date-fns';

export class AppointmentService {
  static getAllDoctors(): Doctor[] {
    return doctors;
  }

  static getDoctorById(doctorId: string): Doctor | undefined {
    return doctors.find(doc => doc.id === doctorId);
  }

  static getPatientById(patientId: string): Patient | undefined {
    return patients.find(patient => patient.id === patientId);
  }

  static getAppointmentsByDoctorAndDate(doctorId: string, date: Date): Appointment[] {
    return appointments.filter(apt => {
      const aptDate = new Date(apt.startTime);
      return apt.doctorId === doctorId && isSameDay(aptDate, date);
    });
  }

  static getAppointmentsByDoctorAndWeek(doctorId: string, date: Date): Appointment[] {
    const weekStart = startOfWeek(date, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(date, { weekStartsOn: 1 }); // Sunday
    
    return appointments.filter(apt => {
      if (apt.doctorId !== doctorId) return false;
      
      const aptDate = new Date(apt.startTime);
      return isWithinInterval(aptDate, { start: weekStart, end: weekEnd });
    });
  }

  static getAllAppointments(): Appointment[] {
    return appointments;
  }
}
