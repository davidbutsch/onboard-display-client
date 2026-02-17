import {
  Arrays,
  BatteryLineChart,
  Cabin,
  DashboardCard,
  DashboardControl,
  Motor,
  Speedometer,
} from "@/modules/dashboard/components";
import { useFrames } from "@/modules/dashboard/hooks";
import { primary, secondary } from "@/theme/palette";
import { alpha, Box } from "@mui/material";

export const DashboardPage = () => {
  const { frames, latestFrame } = useFrames();

  return (
    <Box
      display="grid"
      gridTemplateColumns="repeat(24, 1fr)"
      gridAutoRows="repeat(12, 1fr)"
      height="100vh"
      gap={2}
      p={2}
    >
      {/* Speedometer */}
      <DashboardCard
        sx={{
          background: `linear-gradient(135deg, ${alpha(
            primary,
            0.2
          )} 0%, ${alpha(secondary, 0.2)} 100%)`,

          gridColumn: "span 7",
          gridRow: "span 4",
        }}
      >
        <Speedometer speed={latestFrame?.speed} />
      </DashboardCard>

      {/* Main Battery */}
      <DashboardCard
        // variant="elevation"
        sx={{ gridColumn: "span 6", gridRow: "span 4" }}
      >
        <BatteryLineChart frames={frames} latestFrame={latestFrame} />
      </DashboardCard>

      {/* Auxiliary Battery */}
      <DashboardCard
        // variant="elevation"
        sx={{
          gridColumn: "span 6",
          gridRow: "span 4",
        }}
      >
        <BatteryLineChart
          frames={frames}
          latestFrame={latestFrame}
          isMain={false}
        />
      </DashboardCard>

      {/* DashboardControl */}
      <DashboardCard
        variant="elevation"
        sx={{
          gridColumn: "span 5",
          gridRow: "span 1",
        }}
      >
        <DashboardControl />
      </DashboardCard>

      {/* Cabin */}
      <DashboardCard
        // variant="elevation"
        sx={{
          gridColumn: "span 5",
          gridRow: "span 3",
        }}
      >
        <Cabin latestFrame={latestFrame} />
      </DashboardCard>

      {/* Motor */}
      <DashboardCard
        // variant="elevation"
        sx={{
          gridColumn: "span 9",
          gridRow: "span 8",
        }}
      >
        <Motor frames={frames} latestFrame={latestFrame} />
      </DashboardCard>

      {/* Arrays */}
      <DashboardCard
        // variant="elevation"
        sx={{
          gridColumn: "span 15",
          gridRow: "span 8",
        }}
      >
        <Arrays frames={frames} latestFrame={latestFrame} />
      </DashboardCard>
    </Box>
  );
};
