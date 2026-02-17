import type { TelemetryFrame } from "@/modules/dashboard/types";
import { Stack, Typography } from "@mui/material";
import { MotorThermometer } from "./MotorThermometer";

export type MotorProps = {
  frames: TelemetryFrame[];
  latestFrame?: TelemetryFrame | undefined;
};

export const Motor = (props: MotorProps) => {
  const { frames, latestFrame } = props;

  if (!latestFrame) return;

  return (
    <Stack height="100%" position="relative">
      <Typography p={2} variant="subtitle1" gutterBottom>
        Motor
      </Typography>
      <Stack direction="row" height="100%">
        <MotorThermometer
          min={20}
          max={200}
          healthRanges={{
            ok: [0, 75],
            warn: [75, 85],
            critical: [85, 200],
          }}
          temperature={latestFrame.motor.temperature}
        />
        {/* <MotorPowerLineChart frames={frames} /> */}
      </Stack>
    </Stack>
  );
};
