import { defineEnv } from "envin";
import { cloudflareWorkers } from "envin/presets/zod";

export default defineEnv({
  extends: [cloudflareWorkers],
});
