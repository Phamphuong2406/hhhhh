const baseUrl = "https://portal.japanvanlines.com/";

export const environment = {
  production: true,
  baseUrl: baseUrl,
  oAuthConfig: {
    issuer: "https://api-portal.japanvanlines.com",
    redirectUri: baseUrl,
    clientId: "JvlPortal_App",
    scope: "JvlPortal JvlPortal_OTP offline_access",
  },
  apis: {
    default: {
      name: "JvlPortal",
      url: "https://api-portal.japanvanlines.com",
    },
  },
};
