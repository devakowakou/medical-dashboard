import { StatCard } from '@/components/dashboard/stat-card';
import { doctorGenderData, patientGenderData, stats } from '@/lib/data';
import { GenderPieChart } from '@/components/dashboard/gender-pie-chart';
import { StethoscopeIcon } from '@/components/icons/stethoscope-icon';
import { Users } from 'lucide-react';
import { HospitalIcon } from '@/components/icons/hospital-icon';
import { PlusSquareIcon } from '@/components/icons/plus-square-icon';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Microscope, HeartPulse } from 'lucide-react';

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Doctor"
        value={stats.doctors.toLocaleString()}
        icon={
          <div className="rounded-md bg-blue-100 p-2">
            <StethoscopeIcon className="size-5 text-blue-600" />
          </div>
        }
        subtitle="155"
      />
      <StatCard
        title="Patient"
        value={stats.patients.toLocaleString()}
        icon={
          <div className="rounded-md bg-sky-100 p-2">
            <Users className="size-5 text-sky-600" />
          </div>
        }
        subtitle="1,554"
      />
      <StatCard
        title="Clinic"
        value={stats.clinics.toLocaleString()}
        icon={
          <div className="rounded-md bg-yellow-100 p-2">
            <HospitalIcon className="size-5 text-yellow-600" />
          </div>
        }
        subtitle="290"
      />
      <StatCard
        title="Specialty"
        value={stats.specialties.toLocaleString()}
        icon={
          <div className="rounded-md bg-green-100 p-2">
            <PlusSquareIcon className="size-5 text-green-600" />
          </div>
        }
        subtitle="21"
      />

      <div className="sm:col-span-2 lg:col-span-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="gender">
              <TabsList>
                <TabsTrigger value="gender">
                  <Users className="mr-2 size-4" /> Gender
                </TabsTrigger>
                <TabsTrigger value="age">
                  <HeartPulse className="mr-2 size-4" /> Age
                </TabsTrigger>
                <TabsTrigger value="region">
                  <Globe className="mr-2 size-4" /> Region
                </TabsTrigger>
              </TabsList>
              <TabsContent value="gender">
                <GenderPieChart data={patientGenderData} />
              </TabsContent>
              <TabsContent value="age">
                <div className="flex h-64 items-center justify-center">
                  <p>Age distribution chart coming soon.</p>
                </div>
              </TabsContent>
              <TabsContent value="region">
                <div className="flex h-64 items-center justify-center">
                  <p>Patient by region chart coming soon.</p>
                </div>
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
            <Tabs defaultValue="gender">
              <TabsList>
                <TabsTrigger value="gender">
                  <Users className="mr-2 size-4" /> Gender
                </TabsTrigger>
                <TabsTrigger value="region">
                  <Globe className="mr-2 size-4" /> Region
                </TabsTrigger>
                <TabsTrigger value="specialty">
                  <Microscope className="mr-2 size-4" /> Specialty
                </TabsTrigger>
              </TabsList>
              <TabsContent value="gender">
                <GenderPieChart data={doctorGenderData} />
              </TabsContent>
              <TabsContent value="region">
                <div className="flex h-64 items-center justify-center">
                  <p>Doctor by region chart coming soon.</p>
                </div>
              </TabsContent>
              <TabsContent value="specialty">
                <div className="flex h-64 items-center justify-center">
                  <p>Doctor by specialty chart coming soon.</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
