import { defineEnv } from "envin";
import { vite } from "envin/presets/zod";

export default defineEnv({
  extends: [vite],
  envStrict: {
    BASE_URL: undefined,
    MODE: undefined,
    PROD: undefined,
    DEV: undefined,
    SSR: undefined,
  },
});
