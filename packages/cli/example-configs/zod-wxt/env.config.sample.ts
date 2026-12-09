import { defineEnv } from "envin";
import { wxt } from "envin/presets/zod";

export default defineEnv({
  extends: [wxt],
  envStrict: {
    MANIFEST_VERSION: 3,
    BROWSER: "chrome",
    CHROME: true,
    FIREFOX: false,
    SAFARI: false,
    EDGE: false,
    OPERA: false,
  },
});
