import { env } from "@/common";
import type { TelemetryFrame } from "@/modules/dashboard/types";

export const getFrames = async (): Promise<TelemetryFrame[]> => {
  const response = await fetch(`${env.API_URL}/telemetry/frames`);

  const body = await response.json();

  if (!response.ok) throw new Error(body);

  return body;
};
