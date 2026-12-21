import Script from 'next/script'
import { siteConfig } from '../lib/site'

function isApolloEnabled() {
  if (!siteConfig.apolloAppId) return false
  // Keep local + Vercel preview sessions out of Apollo visitor matching
  if (process.env.NODE_ENV !== 'production') return false
  if (process.env.NEXT_PUBLIC_VERCEL_ENV && process.env.NEXT_PUBLIC_VERCEL_ENV !== 'production') {
    return false
  }
  return true
}

/**
 * Apollo.io website tracker (official snippet via next/script).
 * Empty NEXT_PUBLIC_APOLLO_APP_ID disables; only loads in production.
 */
export function ApolloTracker() {
  if (!isApolloEnabled()) return null

  const appId = siteConfig.apolloAppId

  return (
    <Script id="apollo-tracker" strategy="afterInteractive">
      {`
        (function initApollo(){
          var n = Math.random().toString(36).substring(7);
          var o = document.createElement("script");
          o.src = "https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=" + n;
          o.async = true;
          o.defer = true;
          o.onload = function () {
            window.trackingFunctions.onLoad({ appId: "${appId}" });
          };
          document.head.appendChild(o);
        })();
      `}
    </Script>
  )
}
