import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_NAME: { public: true, static: true },
  PUBLIC_SOCIAL_EMAIL_ADDRESS: { public: true, static: true },
  PUBLIC_SOCIAL_GITHUB_URL: { public: true, static: true },
});
