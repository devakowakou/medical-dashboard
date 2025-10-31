'use client';

import * as React from 'react';
import { Pie, PieChart, Cell, Legend, Tooltip } from 'recharts';
import {
  ChartContainer,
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
  const chartConfig = data.reduce(
    (acc, item) => {
      acc[item.gender] = { label: item.gender, color: item.fill };
      return acc;
    },
    {} as any
  );

  return (
    <ChartContainer
      config={chartConfig}
      className="flex h-full flex-col items-center"
    >
      <PieChart width={400} height={250}>
        <Tooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel nameKey="gender" />}
        />
        <Pie
          data={data}
          dataKey="count"
          nameKey="gender"
          innerRadius={60}
          outerRadius={80}
          strokeWidth={2}
          startAngle={90}
          endAngle={450}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend
          content={<ChartLegendContent nameKey="gender" />}
          className="pt-4"
        />
      </PieChart>
    </ChartContainer>
  );
}
