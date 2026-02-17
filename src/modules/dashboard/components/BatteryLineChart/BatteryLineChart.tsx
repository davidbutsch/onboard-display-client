import { error, primary, warning } from "@/theme/palette";
import { Box, Chip, Stack, Typography } from "@mui/material";
import {
  areaElementClasses,
  LineChart,
  lineElementClasses,
} from "@mui/x-charts";
import type { TelemetryFrame } from "../../types";

const SAFE_COLOR = primary;
const WARNING_COLOR = warning;
const DANGER_COLOR = error;

export type BatteryLineChartProps = {
  frames: TelemetryFrame[];
  latestFrame?: TelemetryFrame | undefined;
  isMain?: boolean | undefined;
};

export const BatteryLineChart = (props: BatteryLineChartProps) => {
  const { frames, latestFrame, isMain = true } = props;

  if (!latestFrame) return;

  // Parse battery data
  const xAxisData = frames.map((_frame, i) => i);
  const batteryData = frames.map((frame) =>
    isMain ? frame.batteries.main.percent : frame.batteries.auxiliary.percent
  );

  const latestBatteryData = isMain
    ? latestFrame?.batteries.main
    : latestFrame?.batteries.auxiliary;

  const color =
    batteryData[batteryData.length - 1] > 66
      ? SAFE_COLOR
      : batteryData[batteryData.length - 1] > 33
      ? WARNING_COLOR
      : DANGER_COLOR;

  return (
    <Stack height="100%" position="relative">
      <Box p={2}>
        <Typography variant="subtitle1" gutterBottom>
          {isMain ? "Main" : "Auxiliary"} Battery
        </Typography>
        <Stack direction="row" gap={1}>
          <Chip
            size="small"
            sx={{
              width: "100%",
            }}
            variant="outlined"
            label={`${Math.round(latestBatteryData.current * 10) / 10}A`}
          />
          <Chip
            size="small"
            sx={{
              width: "100%",
            }}
            variant="outlined"
            label={`${Math.round(latestBatteryData.voltage * 10) / 10}V`}
          />
        </Stack>
      </Box>
      <Typography
        variant="h3"
        sx={{
          position: "absolute",
          bottom: "16px",
          right: "16px",

          color: color,
        }}
      >
        {Math.round(latestBatteryData?.percent * 10) / 10}%
      </Typography>

      <Box height="100%" position="relative">
        <LineChart
          skipAnimation
          sx={{
            position: "absolute",

            [`& .${lineElementClasses.root}`]: {
              opacity: 0.5,
            },

            [`& .${areaElementClasses.root}`]: {
              opacity: 0.15,
              "mask-image": `linear-gradient(to bottom, 
                      rgba(0,0,0,1) 0%, 
                      rgba(0,0,0,0) 100%)`,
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
              position: "none",
              min: 0,
              max: 100,
            },
          ]}
          series={[
            {
              data: batteryData,
              area: true,
              baseline: 0,
              showMark: false,
              color: color,
            },
          ]}
        />
      </Box>
    </Stack>
  );
};
