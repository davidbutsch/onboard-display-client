import { Stack, Typography } from "@mui/material";
import type { TelemetryFrame } from "../../types";
import { ArrayLabel } from "./ArrayLabel";
import {
  array1Color,
  array2Color,
  array3Color,
  array4Color,
  ArraysLineChart,
} from "./ArraysLineChart";
import { AverageArrayPower } from "./AverageArrayPower";

export type ArraysProps = {
  frames: TelemetryFrame[];
  latestFrame?: TelemetryFrame | undefined;
};

export const Arrays = (props: ArraysProps) => {
  const { frames, latestFrame } = props;

  if (!latestFrame) return;

  return (
    <Stack>
      <Typography p={2} variant="subtitle1" gutterBottom>
        Solar Arrays
      </Typography>
      <ArraysLineChart frames={frames} />
      <Stack direction="row" gap={4} p={2}>
        <ArrayLabel
          arrayData={latestFrame.arrays[0]}
          color={array1Color}
          title={"Array 1"}
        />
        <ArrayLabel
          arrayData={latestFrame.arrays[1]}
          color={array2Color}
          title={"Array 2"}
        />
        <ArrayLabel
          arrayData={latestFrame.arrays[2]}
          color={array3Color}
          title={"Array 3"}
        />
        <ArrayLabel
          arrayData={latestFrame.arrays[3]}
          color={array4Color}
          title={"Array 4"}
        />
        <AverageArrayPower frames={frames} />
      </Stack>
    </Stack>
  );
};
