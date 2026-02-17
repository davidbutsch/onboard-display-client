import { Divider, Stack } from "@mui/material";
import { CruiseControl } from "./CruiseControl";
import { SpeedGauge } from "./SpeedGauge";

export type SpeedometerProps = {
  speed?: number | undefined;
};

export const Speedometer = (props: SpeedometerProps) => {
  const { speed } = props;

  if (!speed) return;

  return (
    <Stack height="100%">
      <SpeedGauge speed={speed} />
      <Divider />
      <CruiseControl />
    </Stack>
  );
};
