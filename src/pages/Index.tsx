import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Users, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-6">
            <Stethoscope className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Hospital Appointment Scheduler
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Efficient appointment management system for healthcare professionals. 
            View and manage doctor schedules with ease.
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/schedule')}
            className="text-lg px-8 py-6"
          >
            <Calendar className="mr-2 h-5 w-5" />
            View Schedule
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-appointment-checkup/10 rounded-lg mb-4">
                <Calendar className="h-8 w-8 text-appointment-checkup" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Day & Week Views</h3>
              <p className="text-sm text-muted-foreground">
                Switch between detailed day view and comprehensive week view
              </p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-appointment-consultation/10 rounded-lg mb-4">
                <Users className="h-8 w-8 text-appointment-consultation" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Multi-Doctor Support</h3>
              <p className="text-sm text-muted-foreground">
                Manage schedules for multiple doctors across specialties
              </p>
            </div>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-appointment-procedure/10 rounded-lg mb-4">
                <Clock className="h-8 w-8 text-appointment-procedure" />
              </div>
              <h3 className="text-lg font-semibold mb-3">Smart Scheduling</h3>
              <p className="text-sm text-muted-foreground">
                30-minute time slots with color-coded appointment types
              </p>
            </div>
          </Card>
        </div>

        {/* Quick Stats */}
        <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">3</div>
              <div className="text-sm text-muted-foreground">Doctors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">50</div>
              <div className="text-sm text-muted-foreground">Patients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">4</div>
              <div className="text-sm text-muted-foreground">Appointment Types</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">8-6</div>
              <div className="text-sm text-muted-foreground">Working Hours</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Index;
