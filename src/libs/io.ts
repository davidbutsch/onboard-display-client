import { env } from "@/common";
import { io } from "socket.io-client";

export const socket = io(env.API_URL);
