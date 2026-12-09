import { defineEnv } from "envin";
import { cloudflareContainers } from "envin/presets/zod";

export default defineEnv({
  extends: [cloudflareContainers],
});
