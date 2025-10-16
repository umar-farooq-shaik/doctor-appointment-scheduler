import { format } from 'date-fns';
import { CalendarOff } from 'lucide-react';
import { Appointment, Patient } from '@/types';
import { AppointmentService } from '@/services/appointmentService';
import { useTimeSlots } from '@/hooks/useAppointments';
import { AppointmentCard } from './AppointmentCard';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

interface DayViewProps {
  date: Date;
  appointments: Appointment[];
  loading?: boolean;
}

export function DayView({ date, appointments, loading = false }: DayViewProps) {
  const timeSlots = useTimeSlots(date);

  const getAppointmentsForSlot = (slotStart: Date, slotEnd: Date) => {
    return appointments.filter(apt => {
      const aptStart = new Date(apt.startTime);
      const aptEnd = new Date(apt.endTime);
      // Check if appointment overlaps with this time slot
      return aptStart < slotEnd && aptEnd > slotStart;
    });
  };

  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  // Empty state
  if (appointments.length === 0) {
    return (
      <div className="border rounded-lg bg-card overflow-hidden">
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <CalendarOff className="h-16 w-16 text-muted-foreground/40 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No Appointments Scheduled
          </h3>
          <p className="text-sm text-muted-foreground text-center max-w-md">
            There are no appointments scheduled for {format(date, 'EEEE, MMMM d, yyyy')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="border rounded-lg bg-card overflow-hidden">
      {/* Time slots */}
      <div className="divide-y divide-calendar-slot">
        {timeSlots.map((slot, index) => {
          const slotAppointments = getAppointmentsForSlot(slot.start, slot.end);
          const isHourMark = slot.start.getMinutes() === 0;
          
          return (
            <div
              key={index}
              className={cn(
                'grid grid-cols-[80px_1fr] hover:bg-calendar-hover transition-colors',
                isHourMark ? 'min-h-16' : 'min-h-12'
              )}
            >
              {/* Time label */}
              <div className={cn(
                'flex items-start justify-end pr-4 pt-2 text-sm border-r border-calendar-slot',
                isHourMark ? 'font-medium text-foreground' : 'text-muted-foreground'
              )}>
                {isHourMark && format(slot.start, 'h:mm a')}
              </div>
              
              {/* Appointments for this slot */}
              <div className="p-2">
                {slotAppointments.length > 0 ? (
                  <div className="space-y-2">
                    {slotAppointments.map(apt => {
                      const patient = AppointmentService.getPatientById(apt.patientId);
                      return (
                        <AppointmentCard
                          key={apt.id}
                          appointment={apt}
                          patient={patient}
                        />
                      );
                    })}
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
