import type { TelemetryFrame } from "@/modules/dashboard/types";
import { textSecondary } from "@/theme/palette";
import { Box } from "@mui/material";
import {
  LineChart,
  chartsGridClasses,
  lineElementClasses,
} from "@mui/x-charts";
import { array1Color } from "../Arrays/ArraysLineChart";

export type MotorPowerLineChartProps = {
  frames: TelemetryFrame[];
};

export const MotorPowerLineChart = (props: MotorPowerLineChartProps) => {
  const { frames } = props;

  const xAxisData = frames.map((_frame, i) => i);
  const powerData = frames.map((frame) => frame.motor.power ?? 0);

  return (
    <Box height="100%" width="60%" ml="auto" position="relative">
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
            showMark: false,
            data: powerData,
            color: array1Color,
          },
        ]}
        grid={{ horizontal: true }}
      />
    </Box>
  );
};
