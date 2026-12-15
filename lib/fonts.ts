import localFont from "next/font/local";

/**
 * Self-hosted fonts (SIL OFL, licences in app/fonts/). No third-party requests.
 *
 * Neue Haas Grotesk is the specified face but needs a commercial licence. When the
 * files are licensed, add them here as a fourth localFont and put that variable
 * first in --font-sans (app/globals.css). Inter Tight is the stand-in.
 */
export const latin = localFont({
  src: "../app/fonts/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-latin",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});
