import { defineEnv } from "envin";
import { coolify } from "envin/presets/zod";

export default defineEnv({
  extends: [coolify],
});
