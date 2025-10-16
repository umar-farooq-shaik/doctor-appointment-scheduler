import { Appointment, Patient, AppointmentType } from '@/types';
import { format } from 'date-fns';
import { Clock, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppointmentCardProps {
  appointment: Appointment;
  patient?: Patient;
  className?: string;
}

const appointmentTypeColors: Record<AppointmentType, string> = {
  checkup: 'bg-appointment-checkup/10 border-appointment-checkup text-appointment-checkup',
  consultation: 'bg-appointment-consultation/10 border-appointment-consultation text-appointment-consultation',
  'follow-up': 'bg-appointment-followup/10 border-appointment-followup text-appointment-followup',
  procedure: 'bg-appointment-procedure/10 border-appointment-procedure text-appointment-procedure',
};

export function AppointmentCard({ appointment, patient, className }: AppointmentCardProps) {
  const startTime = new Date(appointment.startTime);
  const endTime = new Date(appointment.endTime);
  const duration = Math.round((endTime.getTime() - startTime.getTime()) / 60000);

  return (
    <div
      className={cn(
        'rounded-lg border-l-4 p-3 transition-all hover:shadow-md',
        appointmentTypeColors[appointment.type],
        className
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <User className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="font-medium text-sm truncate">
              {patient?.name || 'Unknown Patient'}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-xs opacity-80">
            <Clock className="h-3 w-3 flex-shrink-0" />
            <span>
              {format(startTime, 'h:mm a')} ({duration} min)
            </span>
          </div>
          
          <div className="mt-1.5">
            <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-background/50">
              {appointment.type.charAt(0).toUpperCase() + appointment.type.slice(1)}
            </span>
          </div>
        </div>
      </div>
      
      {appointment.notes && (
        <div className="mt-2 pt-2 border-t border-current/10">
          <p className="text-xs opacity-70 line-clamp-1">{appointment.notes}</p>
        </div>
      )}
    </div>
  );
}
