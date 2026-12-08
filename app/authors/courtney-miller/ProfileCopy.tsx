"use client";

import Link from "next/link";
import { useLanguage } from "@/app/context/LanguageContext";
import { translations } from "@/app/lib/translations";

export function ProfileCopy() {
  const { language } = useLanguage();
  const t = translations[language].authorProfile;

  return (
    <>
      <p className="mt-4 text-gray-700">{t.description}</p>
      <Link href="/" className="mt-6 inline-block underline underline-offset-4">
        {t.backLink}
      </Link>
    </>
  );
}
