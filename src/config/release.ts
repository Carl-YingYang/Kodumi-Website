// SERVER-ONLY CONFIG — DO NOT IMPORT FROM CLIENT COMPONENTS.
// The `server-only` package makes the build FAIL if this file ever leaks
// into the client bundle, guaranteeing the APK URL below can never be
// read, scraped, or altered from the frontend.
import "server-only";

/**
 * Official Kodumi release configuration.
 *
 * The public download button points to the internal `/api/download` route,
 * which redirects here at the server level. The real release URL never
 * appears anywhere in the client-side HTML, JS, or props.
 */
export const RELEASE = {
  version: "1.0.0",
  fileName: "Kodumi-v1.0.0.apk",
  apkUrl:
    "https://github.com/Carl-YingYang/Kodumi/releases/download/v1.0.0/Kodumi-v1.0.0.apk",
  repoUrl: "https://github.com/Carl-YingYang/Kodumi",
  releasesUrl: "https://github.com/Carl-YingYang/Kodumi/releases",
} as const;
