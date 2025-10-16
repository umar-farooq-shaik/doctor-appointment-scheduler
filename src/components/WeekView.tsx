import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { CalendarOff } from 'lucide-react';
import { Appointment } from '@/types';
import { AppointmentService } from '@/services/appointmentService';
import { useTimeSlots } from '@/hooks/useAppointments';
import { AppointmentCard } from './AppointmentCard';
import { Skeleton } from './ui/skeleton';
import { cn } from '@/lib/utils';

interface WeekViewProps {
  date: Date;
  appointments: Appointment[];
  loading?: boolean;
}

export function WeekView({ date, appointments, loading = false }: WeekViewProps) {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 }); // Monday
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const timeSlots = useTimeSlots(date);

  const getAppointmentsForDayAndSlot = (day: Date, slotStart: Date, slotEnd: Date) => {
    // Align slot times to the specific day column so comparisons use the same calendar day
    const daySlotStart = new Date(day);
    daySlotStart.setHours(slotStart.getHours(), slotStart.getMinutes(), 0, 0);
    const daySlotEnd = new Date(day);
    daySlotEnd.setHours(slotEnd.getHours(), slotEnd.getMinutes(), 0, 0);

    return appointments.filter(apt => {
      const aptStart = new Date(apt.startTime);
      const aptEnd = new Date(apt.endTime);
      
      return (
        isSameDay(aptStart, day) &&
        aptStart < daySlotEnd &&
        aptEnd > daySlotStart
      );
    });
  };

  if (loading) {
    return <Skeleton className="h-[600px] w-full" />;
  }

  // Empty state
  if (appointments.length === 0) {
    return (
      <div className="border rounded-lg bg-card overflow-hidden">
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <CalendarOff className="h-16 w-16 text-muted-foreground/40 mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No Appointments This Week
          </h3>
          <p className="text-sm text-muted-foreground text-center max-w-md">
            There are no appointments scheduled for the week of {format(weekStart, 'MMMM d, yyyy')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="border rounded-lg bg-card overflow-x-auto">
      <div className="min-w-[800px] lg:min-w-0">
        {/* Week header */}
        <div className="grid grid-cols-[60px_repeat(7,1fr)] lg:grid-cols-[80px_repeat(7,1fr)] border-b border-calendar-slot bg-muted/30">
          <div className="p-2 lg:p-3 border-r border-calendar-slot" />
          {weekDays.map((day, i) => (
            <div
              key={i}
              className={cn(
                'p-2 lg:p-3 text-center',
                i < 6 && 'border-r border-calendar-slot'
              )}
            >
              <div className="font-semibold text-xs lg:text-sm">
                {format(day, 'EEE')}
              </div>
              <div className={cn(
                'text-[10px] lg:text-xs mt-1',
                isSameDay(day, new Date()) 
                  ? 'text-primary font-medium' 
                  : 'text-muted-foreground'
              )}>
                {format(day, 'MMM d')}
              </div>
            </div>
          ))}
        </div>

        {/* Time grid */}
        <div className="divide-y divide-calendar-slot">
          {timeSlots.map((slot, slotIndex) => {
            const isHourMark = slot.start.getMinutes() === 0;
            
            return (
              <div
                key={slotIndex}
                className={cn(
                  'grid grid-cols-[60px_repeat(7,1fr)] lg:grid-cols-[80px_repeat(7,1fr)]',
                  isHourMark ? 'min-h-16 lg:min-h-20' : 'min-h-12 lg:min-h-16'
                )}
              >
                {/* Time label */}
                <div className={cn(
                  'flex items-start justify-end pr-2 lg:pr-3 pt-2 text-[10px] lg:text-xs border-r border-calendar-slot',
                  isHourMark ? 'font-medium text-foreground' : 'text-muted-foreground'
                )}>
                  {isHourMark && format(slot.start, 'h:mm a')}
                </div>
                
                {/* Day columns */}
                {weekDays.map((day, dayIndex) => {
                  const dayAppointments = getAppointmentsForDayAndSlot(
                    day,
                    slot.start,
                    slot.end
                  );
                  
                  return (
                    <div
                      key={dayIndex}
                      className={cn(
                        'p-1 lg:p-1.5 hover:bg-calendar-hover transition-colors',
                        dayIndex < 6 && 'border-r border-calendar-slot'
                      )}
                    >
                      {dayAppointments.length > 0 && (
                        <div className="space-y-1">
                          {dayAppointments.map(apt => {
                            const patient = AppointmentService.getPatientById(apt.patientId);
                            return (
                              <AppointmentCard
                                key={apt.id}
                                appointment={apt}
                                patient={patient}
                                className="text-[10px] lg:text-xs"
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
