import { AppLayout } from "@/modules/layout";
import { Outlet, type RouteObject } from "react-router-dom";
import { FramesProvider } from "../hooks";
import { DashboardPage } from "./DashboardPage";

export const dashboardRoutes: RouteObject[] = [
  {
    element: (
      <AppLayout>
        <FramesProvider>
          <Outlet />
        </FramesProvider>
      </AppLayout>
    ),
    children: [{ path: "/", element: <DashboardPage /> }],
  },
];
