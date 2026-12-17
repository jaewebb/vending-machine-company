import { betterAuth } from "better-auth";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL_UNPOOLED,
  }),
  emailAndPassword: { enabled: true },
  trustedOrigins: ["http://localhost:3000", "http://192.168.1.88:3000"],
});
