const required = (key: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`Missing required env var: ${key}`)
  }
  return value
}

export const env = {
  apiUrl: required('VITE_API_URL', import.meta.env.VITE_API_URL),
  appName: import.meta.env.VITE_APP_NAME ?? 'Inboxly',
  sentryDsn: import.meta.env.VITE_SENTRY_DSN,
  posthogKey: import.meta.env.VITE_POSTHOG_KEY,
  reverbAppKey: import.meta.env.VITE_REVERB_APP_KEY,
  reverbHost: import.meta.env.VITE_REVERB_HOST,
  reverbPort: import.meta.env.VITE_REVERB_PORT,
  reverbScheme: import.meta.env.VITE_REVERB_SCHEME ?? 'https',
} as const
