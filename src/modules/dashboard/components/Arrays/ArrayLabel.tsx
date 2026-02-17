import type { TelemetryFrameArray } from "@/modules/dashboard/types";
import { Box, Stack, Typography } from "@mui/material";
import { ArrayLabelProperty } from "./ArrayLabelProperty";

export type ArrayLabelProps = {
  arrayData: TelemetryFrameArray;
  color: string;
  title: string;
};

export const ArrayLabel = (props: ArrayLabelProps) => {
  const { arrayData, color, title } = props;

  return (
    <Box>
      <Stack direction="row" alignItems="center" gap={1} mb={1 / 2}>
        <Box
          sx={{
            width: 16,
            height: 16,
            borderRadius: 1 / 3,
            bgcolor: color,
          }}
        />
        <Typography variant="subtitle2">{title}</Typography>
      </Stack>
      {/* Power property */}
      <ArrayLabelProperty
        propertyText={`${Math.round(arrayData.power * 10) / 10}W`}
        color={color}
      />
      {/* Current property */}
      <ArrayLabelProperty
        propertyText={`${Math.round(arrayData.current * 10) / 10}A`}
        color={color}
      />
      {/* Voltage property */}
      <ArrayLabelProperty
        propertyText={`${Math.round(arrayData.voltage * 10) / 10}A`}
        color={color}
      />
    </Box>
  );
};
