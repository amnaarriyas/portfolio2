import '../styles/globals.css';
import { Instrument_Serif } from 'next/font/google';
import localFont from 'next/font/local';
import Link from "next/link";
import { recents } from "../data/projects";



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
    }
  ],
  variable: '--font-clash',
});


// Load Instrument Serif Italic (for accents)
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  style: ['italic'],
  variable: '--font-serif',
  weight: '400',
  display: 'swap',
});



function MyApp({ Component, pageProps }) {
  return (
<main className={`${instrumentSerif.variable} ${clashDisplay.variable}`}>
  <Component {...pageProps} />
</main>

  );
}

export default MyApp;
