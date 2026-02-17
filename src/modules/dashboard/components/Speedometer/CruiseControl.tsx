import { Box, Icon, IconButton, Stack, Typography } from "@mui/material";

export const CruiseControl = () => {
  return (
    <Box p={1}>
      <Stack direction="row" gap={1} alignItems="center">
        <Box pl={1}>
          <Typography
            textTransform="uppercase"
            color="textSecondary"
            fontSize={12}
          >
            Cruise Control
          </Typography>
          <Typography variant="subtitle2" fontSize={15}>
            Disabled
          </Typography>
        </Box>

        <IconButton
          sx={{
            ml: "auto",
          }}
        >
          <Icon className="material-symbols-outlined">remove</Icon>
        </IconButton>
        <IconButton>
          <Icon className="material-symbols-outlined">add</Icon>
        </IconButton>
      </Stack>
    </Box>
  );
};
