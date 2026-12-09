import { defineEnv } from "envin";
import { vite } from "envin/presets/zod";

export default defineEnv({
  extends: [vite],
  envStrict: {
    BASE_URL: "http://localhost:5173",
    MODE: "development",
    PROD: false,
    DEV: true,
    SSR: false,
  },
});
