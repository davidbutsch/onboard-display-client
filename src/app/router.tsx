import { useRoutes } from "react-router-dom";

import { dashboardRoutes } from "@/modules/dashboard";
import { CssBaseline } from "@mui/material";
import { Outlet, type RouteObject } from "react-router-dom";

export const routes: RouteObject[] = [
  {
    element: (
      <>
        <CssBaseline />
        <Outlet />
      </>
    ),
    children: [
      {
        children: dashboardRoutes,
      },
    ],
  },
];

export const AppRouter = () => {
  const route = useRoutes(routes);

  return route;
};
