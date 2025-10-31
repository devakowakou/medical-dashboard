import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ChevronRight,
  Plus,
} from 'lucide-react';
import { AlgeriaMapIcon } from '@/components/icons/algeria-map-icon';
import { LayoutGridIcon } from '@/components/icons/layout-grid-icon';
import { MapPinIcon } from '@/components/icons/map-pin-icon';

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <h1 className="text-2xl font-semibold">Appointments</h1>
          <span className="text-muted-foreground">465</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9">
            <LayoutGridIcon className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9">
            <MapPinIcon className="size-4" />
          </Button>
          <Button className="h-9 gap-1">
            <Plus className="size-4" />
            <span>New</span>
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">Algiers</h2>
            <ChevronRight className="size-5 text-muted-foreground" />
          </div>
          <div>
            <p className="text-5xl font-bold">36%</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p>
              Appointments : <span className="font-semibold text-blue-500">300</span>
            </p>
            <p>
              Done : <span className="font-semibold text-green-500">230</span>
            </p>
            <p>
              Canceled : <span className="font-semibold text-red-500">70</span>
            </p>
            <p>
              Missed : <span className="font-semibold">-</span>
            </p>
          </div>
          <div>
            <h3 className="mb-3 font-medium">Top Specialities :</h3>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm text-blue-500 hover:underline">
                Dental Care
              </a>
              <a href="#" className="text-sm text-blue-500 hover:underline">
                Dermatology
              </a>
              <a href="#" className="text-sm text-blue-500 hover:underline">
                Cardiology
              </a>
            </div>
          </div>
        </div>
        <div className="relative lg:col-span-2">
          <Card className="h-full min-h-[400px] overflow-hidden">
            <CardContent className="p-0">
              <AlgeriaMapIcon className="h-full w-full object-cover" />
            </CardContent>
          </Card>
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button variant="outline" size="icon" className="h-8 w-8 bg-background">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8 bg-background">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
