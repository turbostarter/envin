import { defineEnv } from "envin";
import { railway } from "envin/presets/zod";

export default defineEnv({
  extends: [railway],
});
