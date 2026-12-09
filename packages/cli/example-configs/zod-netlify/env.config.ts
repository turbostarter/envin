import { defineEnv } from "envin";
import { netlify } from "envin/presets/zod";

export default defineEnv({
  extends: [netlify],
});
