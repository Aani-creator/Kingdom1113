"use client";
import { useRouter } from "next/navigation";

export default function LangSwitch({ lang, langs }: { lang: string; langs: { code: string; flag: string; name: string }[] }) {
  const router = useRouter();
  return (
    <select
      value={lang}
      style={{ width: "auto" }}
      onChange={(e) => {
        document.cookie = `lang=${e.target.value}; path=/; max-age=31536000`;
        router.refresh();
      }}
    >
      {langs.map((l) => <option key={l.code} value={l.code}>{l.flag} {l.name}</option>)}
    </select>
  );
}
