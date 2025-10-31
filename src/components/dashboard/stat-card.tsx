import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value?: string;
  subtitle: string;
  icon: ReactNode;
}

export function StatCard({ title, subtitle, icon }: StatCardProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center gap-2">
          {icon}
          <div className="flex flex-col">
            <p className="text-2xl font-bold">{subtitle}</p>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  );
}
