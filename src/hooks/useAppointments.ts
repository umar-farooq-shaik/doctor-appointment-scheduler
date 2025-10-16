import { useState, useEffect, useMemo } from 'react';
import { Appointment, Doctor, Patient } from '@/types';
import { AppointmentService } from '@/services/appointmentService';
import { TimeSlot } from '@/domain/TimeSlot';

export function useAppointments(doctorId: string, date: Date, viewMode: 'day' | 'week' = 'day') {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    
    // Simulate async data fetching
    setTimeout(() => {
      const fetchedAppointments = viewMode === 'day'
        ? AppointmentService.getAppointmentsByDoctorAndDate(doctorId, date)
        : AppointmentService.getAppointmentsByDoctorAndWeek(doctorId, date);
      
      setAppointments(fetchedAppointments);
      setLoading(false);
    }, 300);
  }, [doctorId, date, viewMode]);

  return { appointments, loading };
}

export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setDoctors(AppointmentService.getAllDoctors());
      setLoading(false);
    }, 100);
  }, []);

  return { doctors, loading };
}

export function useTimeSlots(date: Date) {
  return useMemo(() => TimeSlot.generateDaySlots(date), [date]);
}

export function useAppointmentDetails(appointments: Appointment[]) {
  return useMemo(() => {
    return appointments.map(apt => ({
      ...apt,
      patient: AppointmentService.getPatientById(apt.patientId),
    }));
  }, [appointments]);
}
