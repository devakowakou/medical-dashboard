import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function OverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Overview</h1>
      <Card>
        <CardHeader>
          <CardTitle>Overview Page</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is the overview page. Content will be added here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
