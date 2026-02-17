import { Icon, IconButton, Stack } from "@mui/material";

export const DashboardControl = () => {
  return (
    <Stack
      height="100%"
      p={2}
      direction="row"
      justifyContent="space-around"
      alignItems="center"
    >
      <IconButton>
        <Icon className="material-symbols-outlined">refresh</Icon>
      </IconButton>
      <IconButton>
        <Icon className="material-symbols-outlined">notifications</Icon>
      </IconButton>
      <IconButton>
        <Icon className="material-symbols-outlined">settings</Icon>
      </IconButton>
    </Stack>
  );
};
