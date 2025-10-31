'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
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
  const chartConfig = data.reduce((acc, item) => {
    acc[item.gender] = { label: item.gender, color: item.fill };
    return acc;
  }, {} as ChartConfig);

  return (
    <div className="flex h-full flex-col items-center">
      <div className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[200px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={data}
              dataKey="count"
              nameKey="gender"
              innerRadius={50}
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
      </div>
       <ChartLegend
          content={<ChartLegendContent nameKey="gender" />}
          className="pt-4"
        />
    </div>
  );
}
