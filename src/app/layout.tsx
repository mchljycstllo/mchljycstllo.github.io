import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/space-grotesk";
import { Navbar } from "@/components/navbar";
import { openGraph } from "@/content/metadata";
import { profile, publicProjects, publicResume } from "@/content/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: `${profile.name} | ${profile.brand}`,
    template: `%s | ${profile.brand}`,
  },
  description: profile.description,
  icons: [{ rel: "icon", url: "/icon.png", type: "image/png", sizes: "64x64" }],
  openGraph,
  twitter: { card: "summary_large_image", images: ["/social-card.png"] },
};

const navigation = [
  { href: "/about/", label: "About" },
  {
    href: "/projects/",
    label: "Projects",
    subpages: publicProjects.map(({ slug }) => `/projects/${slug}/`),
  },
  { href: "/contact/", label: "Contact" },
  ...(publicResume
    ? [{ href: publicResume.href, label: publicResume.label }]
    : []),
];

const themeStorageKey = "mjc-theme";
const themeScript = `
try {
  if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar
          brand={profile.brand}
          navigation={navigation}
          storageKey={themeStorageKey}
        />
        <main
          className="shell flex-1 py-12 md:py-16 lg:py-20"
          id="main-content"
          tabIndex={-1}
        >
          {children}
        </main>
        <footer className="border-t border-border bg-surface-subtle/50 py-10 transition-colors">
          <div className="shell flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex flex-col items-center gap-1 sm:items-start">
              <span className="font-display font-bold tracking-tight text-foreground">
                {profile.brand}
              </span>
              <p className="text-xs text-foreground-subtle">
                {profile.name} · {profile.role}
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm text-foreground-muted">
              {profile.links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="transition-colors hover:text-cyan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ))}
              <Link
                href="/contact/"
                className="transition-colors hover:text-cyan"
              >
                Contact
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
