import "./globals.css";
import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { KINGDOM_NAME } from "@/lib/config";
import { LANGS, getT } from "@/lib/i18n";

export const metadata = { title: KINGDOM_NAME, description: `${KINGDOM_NAME} · KvK` };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getT();
  return (
    <html lang={lang}>
      <body>
        <header>
          <span className="brand">{KINGDOM_NAME}</span>
          <Link href="/">{t.navSignup}</Link>
          <Link href="/schedule">{t.navSchedule}</Link>
          <Link href="/teams">{t.navTeams}</Link>
          <Link href="/admin">{t.navAdmin}</Link>
          <LangSwitch lang={lang} langs={LANGS} />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
