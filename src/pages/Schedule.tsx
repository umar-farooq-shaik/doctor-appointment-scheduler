import { useDoctors } from '@/hooks/useAppointments';
import { ScheduleView } from '@/components/ScheduleView';
import { Skeleton } from '@/components/ui/skeleton';

const Schedule = () => {
  const { doctors, loading } = useDoctors();

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">No Doctors Found</h1>
          <p className="text-muted-foreground">Please add doctors to view schedules.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <ScheduleView doctors={doctors} initialDoctorId={doctors[0].id} />
      </div>
    </div>
  );
};

export default Schedule;
