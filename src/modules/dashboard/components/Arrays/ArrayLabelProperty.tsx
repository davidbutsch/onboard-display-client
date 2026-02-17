import { Box, Stack, Typography } from "@mui/material";

export type ArrayLabelPropertyProps = {
  propertyText: string;
  color: string;
};

export const ArrayLabelProperty = (props: ArrayLabelPropertyProps) => {
  const { propertyText, color } = props;

  return (
    <Stack direction="row" alignItems="center" gap={1}>
      <Box
        sx={{
          width: 16,
          height: 8,
          borderRadius: 1 / 3,
          bgcolor: color,
          opacity: 0.5,
        }}
      />
      <Typography color="textSecondary" fontSize={12}>
        {propertyText}
      </Typography>
    </Stack>
  );
};
