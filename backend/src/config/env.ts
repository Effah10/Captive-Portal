import "dotenv/config";
import { z } from "zod";

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
    PORT: z.coerce.number().int().positive().default(3000),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
    CORS_ORIGIN: z.string().min(1).default("http://localhost:5173"),

    // Used when JWT auth is implemented (required in production)
    JWT_SECRET: z.string().min(32).optional(),

    // Used when MikroTik integration is implemented
    MIKROTIK_HOST: z.string().optional(),
    MIKROTIK_USER: z.string().optional(),
    MIKROTIK_PASSWORD: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === "production" && !data.JWT_SECRET) {
      ctx.addIssue({
        code: "custom",
        message: "JWT_SECRET is required when NODE_ENV is production",
        path: ["JWT_SECRET"],
      });
    }
  });

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment variables:");
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;
