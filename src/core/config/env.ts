export const env = {
  API_URL: import.meta.env.VITE_API_URL as string | undefined ?? "http://localhost:8080",
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
} as const;
