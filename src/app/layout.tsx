import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://esraa-amaireh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Esraa Amaireh | PHP & Drupal Developer",
    template: "%s | Esraa Amaireh",
  },
  description:
    "PHP, Drupal, and Laravel development, website bug fixes, responsive implementation, REST API integrations, and functional and UI/UX testing by Esraa Amaireh.",
  keywords: [
    "Esraa Amaireh",
    "Full Stack Developer",
    "PHP Developer",
    "Drupal Developer",
    "Laravel Developer",
    "Website QA",
    "Next.js Developer",
    "React Developer",
    "Kotlin Developer",
    "Spring Boot Developer",
  ],
  authors: [{ name: "Esraa Amaireh" }],
  creator: "Esraa Amaireh",
  icons: {
    icon: "/logo/esraa-logo-light-purple.svg",
    shortcut: "/logo/esraa-logo-light-purple.svg",
    apple: "/logo/esraa-logo-light-purple.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Esraa Amaireh | PHP & Drupal Developer",
    description:
      "PHP, Drupal, Laravel development, website fixes, responsive implementation, and website QA by Esraa Amaireh.",
    siteName: "Esraa Amaireh Portfolio",
    images: [{ url: "/logo/esraa-logo.png", alt: "Esraa Amaireh portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Esraa Amaireh | PHP & Drupal Developer",
    description:
      "PHP, Drupal, and Laravel development, website fixes, responsive implementation, and functional and UI/UX testing.",
    images: ["/logo/esraa-logo.png"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full overflow-x-hidden scroll-smooth">
      <body className="min-h-full overflow-x-hidden text-white antialiased">
        {children}
      </body>
    </html>
  );
}
