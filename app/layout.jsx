const faviconPath = "/about/favicon";

export const metadata = {
  title: "About Outpickz | Smarter Everyday Shopping",

  description:
    "Discover Outpickz, our mission, vision, and commitment to smarter everyday shopping.",

  icons: {
    icon: [
      {
        url: `${faviconPath}/favicon-96x96.png`,
        type: "image/png",
        sizes: "96x96",
      },
      {
        url: `${faviconPath}/favicon.svg`,
        type: "image/svg+xml",
      },
    ],

    shortcut: `${faviconPath}/favicon.ico`,

    apple: [
      {
        url: `${faviconPath}/apple-touch-icon.png`,
        sizes: "180x180",
      },
    ],
  },

  manifest: `${faviconPath}/site.webmanifest`,

  appleWebApp: {
    title: "Outpickz",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
