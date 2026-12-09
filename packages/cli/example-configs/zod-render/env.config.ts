import { defineEnv } from "envin";
import { render } from "envin/presets/zod";

export default defineEnv({
  extends: [render],
});
