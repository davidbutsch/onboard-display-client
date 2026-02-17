import { env } from "@/common";
import { socket } from "@/libs";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { TelemetryFrame } from "../types";

// FramesContext.tsx
const FramesContext = createContext<{
  frames: TelemetryFrame[];
  latestFrame?: TelemetryFrame | undefined;
  historyLimit: number;
}>({
  frames: [],
  latestFrame: undefined,
  historyLimit: 0,
});

export type FramesProviderProps = {
  children: ReactNode;
};

export const FramesProvider = (props: FramesProviderProps) => {
  const { children } = props;

  const [frames, setFrames] = useState<TelemetryFrame[]>([]);
  const [historyLimit, setHistoryLimit] = useState(0);
  const latestFrame = frames.at(frames.length - 1);

  const safeSetFrames = (newFrames: TelemetryFrame[]) => {
    if (newFrames.length >= historyLimit)
      setFrames(newFrames.slice(-historyLimit));
    else setFrames(newFrames);
  };

  useEffect(() => {
    fetch(`${env.API_URL}/telemetry/frames`)
      .then((res) => res.json())
      .then(safeSetFrames);

    fetch(`${env.API_URL}/telemetry/historyLimit`)
      .then((res) => res.json())
      .then(setHistoryLimit);

    socket.on("frame", (frame) => {
      // Push new frame, cap frames to historyLimit

      setFrames((prev) => {
        if (prev.length >= historyLimit) return [...prev.slice(1), frame];
        return [...prev, frame];
      });
    });
  }, []);

  return (
    <FramesContext.Provider value={{ frames, latestFrame, historyLimit }}>
      {children}
    </FramesContext.Provider>
  );
};

export const useFrames = () => useContext(FramesContext);
