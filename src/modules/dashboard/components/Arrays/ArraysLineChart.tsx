import type { TelemetryFrame } from "@/modules/dashboard/types";
import { textSecondary } from "@/theme/palette";
import { Box } from "@mui/material";
import {
  chartsGridClasses,
  LineChart,
  lineElementClasses,
} from "@mui/x-charts";

export const array1Color = "#79a8ffff";
export const array2Color = "#e079ffff";
export const array3Color = "#ffc579ff";
export const array4Color = "#9dff79ff";

export type ArraysLineChartProps = {
  frames: TelemetryFrame[];
};

export const ArraysLineChart = (props: ArraysLineChartProps) => {
  const { frames } = props;

  const xAxisData = frames.map((_frame, i) => i);
  const array1Data = frames.map((frame) => frame.arrays[0]?.power ?? 0);
  const array2Data = frames.map((frame) => frame.arrays[1]?.power ?? 0);
  const array3Data = frames.map((frame) => frame.arrays[2]?.power ?? 0);
  const array4Data = frames.map((frame) => frame.arrays[3]?.power ?? 0);

  return (
    <Box height="100%" position="relative">
      <LineChart
        skipAnimation
        sx={{
          [`& .${chartsGridClasses.root}, & .${lineElementClasses.root}`]: {
            "mask-image": `linear-gradient(to left,
              rgba(0,0,0,1) 0%,
              rgba(0,0,0,1) 80%,
              rgba(0,0,0,0) 100%)`,
          },
          [`& .${chartsGridClasses.horizontalLine}`]: {
            shapeRendering: "auto",
          },
        }}
        margin={{
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        }}
        xAxis={[
          {
            data: xAxisData,
            position: "none",
          },
        ]}
        yAxis={[
          {
            disableTicks: true,
            disableLine: true,
            tickLabelStyle: {
              fontSize: 14,
              fill: textSecondary,
            },
            tickLabelPlacement: "middle",
          },
        ]}
        series={[
          {
            id: "array1",
            showMark: false,
            data: array1Data,
            color: array1Color,
          },
          {
            id: "array2",
            showMark: false,
            data: array2Data,
            color: array2Color,
          },
          {
            id: "array3",
            showMark: false,
            data: array3Data,
            color: array3Color,
          },
          {
            id: "array4",
            showMark: false,
            data: array4Data,
            color: array4Color,
          },
        ]}
        grid={{ horizontal: true }}
      />
    </Box>
  );
};
