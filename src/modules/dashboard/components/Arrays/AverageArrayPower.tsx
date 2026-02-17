import type { TelemetryFrame } from "@/modules/dashboard/types";
import { Chip, Stack, Typography } from "@mui/material";

export type AverageArrayPowerProps = {
  frames: TelemetryFrame[];
};

export const AverageArrayPower = (props: AverageArrayPowerProps) => {
  const { frames } = props;

  // Flatten all array metrics from all frames
  const allArrayVoltages = frames.flatMap((frame) =>
    frame.arrays.map((a) => a.voltage)
  );
  const allArrayCurrents = frames.flatMap((frame) =>
    frame.arrays.map((a) => a.current)
  );
  const allArrayPowers = frames.flatMap((frame) =>
    frame.arrays.map((a) => a.power)
  );

  // Helper to compute average
  const average = (numbers: number[]) =>
    numbers.length > 0
      ? numbers.reduce((sum, n) => sum + n, 0) / numbers.length
      : 0;

  const averageVoltage = average(allArrayVoltages);
  const averageCurrent = average(allArrayCurrents);
  const averagePower = average(allArrayPowers);

  return (
    <Stack>
      <Typography textTransform="uppercase" color="textSecondary" fontSize={12}>
        AVG Performance
      </Typography>
      <Typography fontSize={22}>{`${averagePower.toFixed(1)}W`}</Typography>
      <Stack direction="row" gap={1} mt="auto">
        <Chip
          size="small"
          sx={{
            width: "100%",
          }}
          variant="outlined"
          label={`${averageCurrent.toFixed(1)}A`}
        />
        <Chip
          size="small"
          sx={{
            width: "100%",
          }}
          variant="outlined"
          label={`${averageVoltage.toFixed(1)}V`}
        />
      </Stack>
    </Stack>
  );
};
