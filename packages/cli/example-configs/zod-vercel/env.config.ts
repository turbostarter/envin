import { defineEnv } from "envin";
import { vercel } from "envin/presets/zod";

export default defineEnv({
  extends: [vercel],
});
