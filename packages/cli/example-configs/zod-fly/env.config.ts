import { defineEnv } from "envin";
import { fly } from "envin/presets/zod";

export default defineEnv({
  extends: [fly],
});
