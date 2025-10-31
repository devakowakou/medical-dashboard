import { StatCard } from '@/components/dashboard/stat-card';
import { doctorGenderData, patientGenderData, stats } from '@/lib/data';
import { GenderPieChart } from '@/components/dashboard/gender-pie-chart';
import { HeartPulse, Globe } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DoctorIcon } from '@/components/icons/doctor-icon';
import { PatientIcon } from '@/components/icons/patient-icon';
import { ClinicIcon } from '@/components/icons/clinic-icon';
import { SpecialtyIcon } from '@/components/icons/specialty-icon';
import { GenderIcon } from '@/components/icons/gender-icon';
import { AgeIcon } from '@/components/icons/age-icon';
import { RegionIcon } from '@/components/icons/region-icon';
import { SpecialtyIcon as SpecialtyTabIcon } from '@/components/icons/specialty-icon-2';

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Doctor"
        value={stats.doctors.toLocaleString()}
        icon={
          <div className="rounded-md bg-blue-100 p-2">
            <DoctorIcon className="size-5 text-blue-600" />
          </div>
        }
      />
      <StatCard
        title="Patient"
        value={stats.patients.toLocaleString()}
        icon={
          <div className="rounded-md bg-sky-100 p-2">
            <PatientIcon className="size-5 text-sky-600" />
          </div>
        }
      />
      <StatCard
        title="Clinic"
        value={stats.clinics.toLocaleString()}
        icon={
          <div className="rounded-md bg-yellow-100 p-2">
            <ClinicIcon className="size-5 text-yellow-600" />
          </div>
        }
      />
      <StatCard
        title="Specialty"
        value={stats.specialties.toLocaleString()}
        icon={
          <div className="rounded-md bg-green-100 p-2">
            <SpecialtyIcon className="size-5 text-green-600" />
          </div>
        }
      />

      <div className="sm:col-span-2 lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="gender" className="data-[state=active]:text-primary">
              <TabsList>
                <TabsTrigger value="gender">
                  <GenderIcon className="mr-2 size-4" /> Gender
                </TabsTrigger>
                <TabsTrigger value="age">
                  <AgeIcon className="mr-2 size-4" /> Age
                </TabsTrigger>
                <TabsTrigger value="region">
                  <RegionIcon className="mr-2 size-4" /> Region
                </TabsTrigger>
              </TabsList>
              <TabsContent value="gender">
                <GenderPieChart data={patientGenderData} />
              </TabsContent>
              <TabsContent value="age">
                <GenderPieChart data={patientGenderData} />
              </TabsContent>
              <TabsContent value="region">
                <GenderPieChart data={patientGenderData} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <div className="sm:col-span-2 lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="gender" className="data-[state=active]:text-primary">
              <TabsList>
                <TabsTrigger value="gender">
                  <GenderIcon className="mr-2 size-4" /> Gender
                </TabsTrigger>
                <TabsTrigger value="region">
                  <RegionIcon className="mr-2 size-4" /> Region
                </TabsTrigger>
                <TabsTrigger value="specialty">
                  <SpecialtyTabIcon className="mr-2 size-4" /> Specialty
                </TabsTrigger>
              </TabsList>
              <TabsContent value="gender">
                <GenderPieChart data={doctorGenderData} />
              </TabsContent>
              <TabsContent value="region">
                <GenderPieChart data={doctorGenderData} />
              </TabsContent>
              <TabsContent value="specialty">
                <GenderPieChart data={doctorGenderData} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
