import { defineEnv } from "envin";
import { upstashRedis } from "envin/presets/zod";

export default defineEnv({
  extends: [upstashRedis],
});
