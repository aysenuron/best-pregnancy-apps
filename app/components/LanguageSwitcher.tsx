"use client";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import { isLanguage, languages } from "@/app/lib/languages";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const { flag, label } = languages[language];

  return (
    <div className="relative flex shrink-0 items-center">
      <Image
        src={`/flags/${flag}.png`}
        alt=""
        width={16}
        height={12}
        unoptimized
        className="pointer-events-none absolute start-2"
      />
      <select
        aria-label={label}
        value={language}
        onChange={(event) => {
          const nextLanguage = event.currentTarget.value;
          if (isLanguage(nextLanguage)) setLanguage(nextLanguage);
        }}
        className="min-h-10 w-28 cursor-pointer appearance-none rounded-full border border-gray-300 bg-white ps-7 pe-6 text-sm font-medium text-gray-900 transition-colors hover:border-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20124d] sm:w-32 sm:ps-8 sm:pe-7"
      >
        {Object.entries(languages).map(([code, { name, direction }]) => (
          <option key={code} value={code} lang={code} dir={direction}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-2 size-3.5 text-gray-600" />
    </div>
  );
}
