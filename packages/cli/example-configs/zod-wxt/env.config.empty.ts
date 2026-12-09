import { defineEnv } from "envin";
import { wxt } from "envin/presets/zod";

export default defineEnv({
  extends: [wxt],
  envStrict: {
    MANIFEST_VERSION: undefined,
    BROWSER: undefined,
    CHROME: undefined,
    FIREFOX: undefined,
    SAFARI: undefined,
    EDGE: undefined,
    OPERA: undefined,
  },
});
