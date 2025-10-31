import { StatCard } from '@/components/dashboard/stat-card';
import { doctorGenderData, patientGenderData, stats } from '@/lib/data';
import { ClipboardList, Hospital, Stethoscope, Users } from 'lucide-react';
import { GenderPieChart } from '@/components/dashboard/gender-pie-chart';

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Doctors"
        value={stats.doctors.toLocaleString()}
        icon={<Stethoscope className="size-5 text-muted-foreground" />}
      />
      <StatCard
        title="Total Patients"
        value={stats.patients.toLocaleString()}
        icon={<Users className="size-5 text-muted-foreground" />}
      />
      <StatCard
        title="Total Clinics"
        value={stats.clinics.toLocaleString()}
        icon={<Hospital className="size-5 text-muted-foreground" />}
      />
      <StatCard
        title="Specialties"
        value={stats.specialties.toLocaleString()}
        icon={<ClipboardList className="size-5 text-muted-foreground" />}
      />

      <div className="sm:col-span-2 lg:col-span-2">
        <GenderPieChart title="Patients by Gender" data={patientGenderData} />
      </div>
      <div className="sm:col-span-2 lg:col-span-2">
        <GenderPieChart title="Doctors by Gender" data={doctorGenderData} />
      </div>
    </div>
  );
}
