import type { TelemetryFrame } from "@/modules/dashboard/types";
import { Stack, Typography } from "@mui/material";

export type CabinProps = { latestFrame?: TelemetryFrame | undefined };

export const Cabin = (props: CabinProps) => {
  const { latestFrame } = props;

  if (!latestFrame) return;

  return (
    <Stack p={2} height="100%" position="relative">
      <Typography variant="subtitle1" gutterBottom>
        Cabin
      </Typography>
      {/* Temperature number */}
      <Typography variant="h4" mt="auto" ml="auto">
        {latestFrame.cabin.temperature.toFixed(1)}°F
      </Typography>
    </Stack>
  );
};
