// Site configuration using environment variables
export const siteConfig = {
  mainSite: {
    url: process.env.MAIN_SITE_URL || "https://kayser-medical.com",
    name: process.env.MAIN_SITE_NAME || "Kayser Medical",
  },
  qote: {
    name: "QOTE",
    fullName: "Quantum Oscillator Theory of Everything",
    description: "Experimental research exploring oscillator models, adaptation, and history dependence.",
  },
  contact: {
    email: "mike@kayser-medical.com",
    kofi: "https://ko-fi.com/michaelkayser",
  },
  social: {
    kofiUsername: "michaelkayser",
  },
}

// Helper function to get the main site URL
export function getMainSiteUrl(): string {
  return siteConfig.mainSite.url
}

// Helper function to get the main site name
export function getMainSiteName(): string {
  return siteConfig.mainSite.name
}
