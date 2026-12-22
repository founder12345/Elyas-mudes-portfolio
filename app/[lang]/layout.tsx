import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../style.css";
import { origin } from "../../content/profile";
export const metadata = { metadataBase: new URL(origin) };
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{document.documentElement.dataset.theme=localStorage.theme||"dark"}catch{}',
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
