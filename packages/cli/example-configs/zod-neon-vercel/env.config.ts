import { defineEnv } from "envin";
import { neonVercel } from "envin/presets/zod";

export default defineEnv({
  extends: [neonVercel],
});
