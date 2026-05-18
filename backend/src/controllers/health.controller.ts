import type { Request, Response } from "express";
import { env } from "../config/env.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  sendSuccess(res, {
    status: "ok",
    service: "tabtech-captive-portal-api",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});
