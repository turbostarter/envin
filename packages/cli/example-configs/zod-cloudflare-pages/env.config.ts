import { defineEnv } from "envin";
import { cloudflarePages } from "envin/presets/zod";

export default defineEnv({
  extends: [cloudflarePages],
});
