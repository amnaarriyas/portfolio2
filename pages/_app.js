// pages/_app.js
import "../styles/globals.css";
import { Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import { useEffect, useRef } from "react";
import { useRouter } from "next/router";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

// Local Clash Display font
const clashDisplay = localFont({
  src: [
    {
      path: '../public/fonts/ClashDisplay-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/ClashDisplay-Regular.otf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-clash',
});

// Google Instrument Serif Italic
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  style: ['italic'],
  variable: '--font-serif',
  weight: '400',
  display: 'swap',
});

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const positions = useRef({});
  const isPopState = useRef(false);

  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return;

    window.history.scrollRestoration = 'manual';

    const onBeforeUnload = () => {
      positions.current[router.asPath] = {
        x: window.scrollX,
        y: window.scrollY,
      };
    };

    const onRouteChangeStart = (url) => {
      if (!isPopState.current) {
        positions.current[router.asPath] = {
          x: window.scrollX,
          y: window.scrollY,
        };
      }
    };

    const onRouteChangeComplete = (url) => {
      if (isPopState.current) {
        const pos = positions.current[url];
        if (pos) {
          window.scrollTo(pos.x, pos.y);
        }
      }
      isPopState.current = false; // reset after restoring
    };

    const onPopState = () => {
      isPopState.current = true; // back/forward navigation
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    router.events.on('routeChangeStart', onRouteChangeStart);
    router.events.on('routeChangeComplete', onRouteChangeComplete);
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      router.events.off('routeChangeStart', onRouteChangeStart);
      router.events.off('routeChangeComplete', onRouteChangeComplete);
      window.removeEventListener('popstate', onPopState);
    };
  }, [router]);

  return (
    <>
      <main className={`${instrumentSerif.variable} ${clashDisplay.variable}`}>
        <Component {...pageProps} />
      </main>
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default MyApp;
