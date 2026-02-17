import { linspace } from "@/modules/dashboard/utilities";
import { border, error, paper, primary, warning } from "@/theme/palette";
import { Box, Stack, Typography } from "@mui/material";

export const thermometerRed = "#ff4b4bff";

export const temperatureRangeGreen = "#4bff63ff";

export type MotorThermometerProps = {
  min?: number | undefined;
  max?: number | undefined;
  healthRanges: { ok: number[]; warn: number[]; critical: number[] };
  temperature: number;
};

export const MotorThermometer = (props: MotorThermometerProps) => {
  const { min = 10, max = 300, healthRanges, temperature } = props;

  const ticks: number[] = linspace(min, max, 5);

  return (
    <Stack p={7 / 2} pt={0} direction="row" height="100%">
      {/* Thermometer */}
      <Box
        sx={{
          position: "relative",

          width: 4,
          height: "100%",

          borderTopRightRadius: 16,
          borderTopLeftRadius: 16,

          outline: `1px solid ${border}`,
          outlineOffset: "2px",

          "&:before": {
            content: "''",

            position: "absolute",
            bottom: -5,
            left: "50%",
            transform: "translateX(-50%)",

            display: "block",
            borderRadius: "50%",

            width: 22,
            height: 22,

            background: thermometerRed,
            border: `3px solid ${paper}`,
            outline: `1px solid ${border}`,
          },
        }}
      >
        {/* Thermometer bar */}
        <Box
          sx={{
            position: "absolute",

            width: "100%",
            height: "100%",

            background: thermometerRed,
            maskImage: `linear-gradient(to top, black ${
              (temperature / max) * 100
            }%, transparent ${(temperature / max) * 100}%)`,
          }}
        />
      </Box>
      {/* Ticks */}
      <Stack
        direction="column-reverse"
        sx={{
          ml: 1,
          height: `${(1 - min / max) * 100}%`, // Get tick span percent based on range
          justifyContent: "space-between",
        }}
      >
        {ticks.map((tick) => (
          <Stack
            direction="row"
            width="fit-content"
            alignItems="center"
            gap={1 / 2}
          >
            <Box
              sx={{
                height: "1px",
                width: 4,
                background: border,
              }}
            />
            <Typography fontSize={14} color="textSecondary">
              {tick}
            </Typography>
          </Stack>
        ))}
      </Stack>

      {/* Health ranges */}
      <Stack position="relative" height="100%" width={16} ml={3 / 2}>
        <Stack
          justifyContent="space-around"
          gap={1 / 2}
          sx={{
            maskImage: `linear-gradient(to bottom, rgba(0, 0, 0, 1) 40%, transparent 85%)`,
          }}
        >
          {Array.from({ length: 20 }, (_, i) => (
            <Box
              key={i}
              sx={{
                width: 16,
                height: 8,
                borderRadius: 1 / 3,

                background: `linear-gradient(to left, ${primary} ${
                  (healthRanges.ok[1] / max) * 100
                }%, ${warning} ${
                  (healthRanges.warn[1] / max) * 100
                }%, ${error} ${(healthRanges.critical[1] / max) * 100}%)`,
                backgroundSize: "calc(20 * 100%) 100%",
                backgroundPosition: `${(i / 19) * 100}% 0`,
                backgroundClip: "content-box",
              }}
            />
          ))}
        </Stack>

        {/* Temperature number */}
        <Typography variant="h5" position="absolute" bottom={0} left={0}>
          {temperature.toFixed(1)}°F
        </Typography>
      </Stack>
    </Stack>
  );
};
