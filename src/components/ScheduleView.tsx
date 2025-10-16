import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, CalendarDays } from 'lucide-react';
import { Doctor } from '@/types';
import { useAppointments } from '@/hooks/useAppointments';
import { DoctorSelector } from './DoctorSelector';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { AppointmentService } from '@/services/appointmentService';
import { cn } from '@/lib/utils';

interface ScheduleViewProps {
  doctors: Doctor[];
  initialDoctorId: string;
}

export function ScheduleView({ doctors, initialDoctorId }: ScheduleViewProps) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(initialDoctorId);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

  const { appointments, loading } = useAppointments(selectedDoctorId, selectedDate, viewMode);
  const selectedDoctor = AppointmentService.getDoctorById(selectedDoctorId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {selectedDoctor?.name || 'Doctor Schedule'}
            </h1>
            {selectedDoctor && (
              <p className="text-muted-foreground mt-1">
                {selectedDoctor.specialty}
              </p>
            )}
          </div>
          
          <DoctorSelector
            doctors={doctors}
            selectedDoctorId={selectedDoctorId}
            onDoctorChange={setSelectedDoctorId}
          />
        </div>
      </Card>

      {/* Controls */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedDate(new Date())}
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newDate = new Date(selectedDate);
                  newDate.setDate(newDate.getDate() - (viewMode === 'day' ? 1 : 7));
                  setSelectedDate(newDate);
                }}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const newDate = new Date(selectedDate);
                  newDate.setDate(newDate.getDate() + (viewMode === 'day' ? 1 : 7));
                  setSelectedDate(newDate);
                }}
              >
                Next
              </Button>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    "justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {viewMode === 'day' 
                    ? format(selectedDate, 'EEEE, MMM d, yyyy')
                    : `Week of ${format(selectedDate, 'MMM d, yyyy')}`
                  }
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex gap-2">
            <Button
              variant={viewMode === 'day' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('day')}
            >
              <CalendarIcon className="h-4 w-4 mr-2" />
              Day View
            </Button>
            <Button
              variant={viewMode === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('week')}
            >
              <CalendarDays className="h-4 w-4 mr-2" />
              Week View
            </Button>
          </div>
        </div>
      </Card>

      {/* Calendar View */}
      <div>
        {viewMode === 'day' ? (
          <DayView 
            date={selectedDate} 
            appointments={appointments}
            loading={loading}
          />
        ) : (
          <WeekView 
            date={selectedDate} 
            appointments={appointments}
            loading={loading}
          />
        )}
      </div>

      {/* Stats */}
      {!loading && (
        <Card className="p-4">
          <div className="text-sm text-muted-foreground">
            Showing {appointments.length} appointment{appointments.length !== 1 ? 's' : ''} for{' '}
            {selectedDoctor?.name}
          </div>
        </Card>
      )}
    </div>
  );
}
