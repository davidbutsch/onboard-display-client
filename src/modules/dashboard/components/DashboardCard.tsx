import type { CardProps } from "@mui/material";
import { Card } from "@mui/material";

export type DashboardCardProps = CardProps;

/**
 * Max width and height is 12
 */
export const DashboardCard = (props: DashboardCardProps) => {
  const { children, variant = "outlined", sx } = props;
  return (
    <Card
      variant={variant}
      sx={{
        overflow: "hidden",
        ...sx,
      }}
    >
      {children}
    </Card>
  );
};
