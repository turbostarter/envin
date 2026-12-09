import { defineEnv } from "envin";
import { supabaseVercel } from "envin/presets/zod";

export default defineEnv({
  extends: [supabaseVercel],
});
