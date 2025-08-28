const baseUrl = "https://erp-portal-staging.japanvanlines.com";

export const environment = {
  production: true,
  baseUrl: baseUrl,
  oAuthConfig: {
    issuer: "https://api-portal-staging.japanvanlines.com",
    redirectUri: baseUrl,
    clientId: "JvlPortal_App",
    scope: "JvlPortal JvlPortal_OTP offline_access",
  },
  apis: {
    default: {
      name: "JvlPortal",
      url: "https://api-portal-staging.japanvanlines.com",
    },
  },
};
