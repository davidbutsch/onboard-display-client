import { Stack, Typography } from "@mui/material";
import {
  GaugeContainer,
  GaugeReferenceArc,
  GaugeValueArc,
} from "@mui/x-charts";

export type SpeedGaugeProps = {
  speed: number;
};

export const SpeedGauge = (props: SpeedGaugeProps) => {
  const { speed } = props;
  return (
    <Stack
      position="relative"
      height="100%"
      justifyContent="center"
      alignItems="center"
      m={1}
    >
      <GaugeContainer
        value={Math.round(speed * 10) / 10}
        valueMin={0}
        valueMax={70}
        startAngle={-110}
        endAngle={110}
        sx={{
          position: "absolute",
          overflow: "visible",

          ["& .MuiGauge-valueText :nth-child(1)"]: {
            transform: "translateY(40px)",
          },
        }}
      >
        <GaugeReferenceArc />
        <GaugeValueArc
          style={{
            filter: "blur(16px)",
          }}
        />
        <GaugeValueArc />
      </GaugeContainer>
      <Typography
        variant="h4"
        textAlign="center"
        marginTop={6}
        marginBottom={-1 / 2}
      >
        {Math.round(speed * 10) / 10}
      </Typography>
      <Typography color="textSecondary" textAlign="center">
        mph
      </Typography>
    </Stack>
  );
};
