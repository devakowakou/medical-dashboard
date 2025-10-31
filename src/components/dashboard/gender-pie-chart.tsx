'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';

interface GenderPieChartProps {
  data: {
    gender: string;
    count: number;
    fill: string;
  }[];
}

export function GenderPieChart({ data }: GenderPieChartProps) {
  const chartConfig = data.reduce(
    (acc, item) => {
      acc[item.gender] = { label: item.gender, color: item.fill };
      return acc;
    },
    {} as any
  );

  return (
    <div className="flex flex-col items-center">
      <ChartContainer
        config={chartConfig}
        className="flex h-full min-h-[200px] w-full flex-col items-center justify-center p-0"
      >
        <PieChart width={200} height={200}>
          <Pie
            data={data}
            dataKey="count"
            nameKey="gender"
            innerRadius={0}
            outerRadius={80}
            strokeWidth={2}
            startAngle={90}
            endAngle={450}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>
      <ChartContainer config={chartConfig} className="w-full">
        <ChartLegend
          content={<ChartLegendContent nameKey="gender" className="!justify-center" />}
          className="-mt-4"
        />
      </ChartContainer>
    </div>
  );
}
