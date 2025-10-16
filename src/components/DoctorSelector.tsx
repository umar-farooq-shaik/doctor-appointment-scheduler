import { Doctor } from '@/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Stethoscope } from 'lucide-react';

interface DoctorSelectorProps {
  doctors: Doctor[];
  selectedDoctorId: string;
  onDoctorChange: (doctorId: string) => void;
  loading?: boolean;
}

export function DoctorSelector({ 
  doctors, 
  selectedDoctorId, 
  onDoctorChange,
  loading = false 
}: DoctorSelectorProps) {
  const selectedDoctor = doctors.find(doc => doc.id === selectedDoctorId);

  return (
    <div className="space-y-2">
      <Select value={selectedDoctorId} onValueChange={onDoctorChange} disabled={loading}>
        <SelectTrigger className="w-full md:w-[300px]">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-4 w-4 text-primary" />
            <SelectValue placeholder="Select a doctor" />
          </div>
        </SelectTrigger>
        <SelectContent>
          {doctors.map(doctor => (
            <SelectItem key={doctor.id} value={doctor.id}>
              <div className="flex flex-col">
                <span className="font-medium">{doctor.name}</span>
                <span className="text-xs text-muted-foreground">{doctor.specialty}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {selectedDoctor && (
        <div className="text-xs text-muted-foreground mt-1">
          <div className="font-medium mb-1">Working Hours</div>
          <div className="space-y-0.5">
            {Object.entries(selectedDoctor.workingHours).map(([day, hours]) => (
              <div key={day} className="flex justify-between gap-2">
                <span className="capitalize">{day}:</span>
                <span className="font-medium">{hours.start} - {hours.end}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
