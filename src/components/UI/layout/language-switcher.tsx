"use client";

import { Select, SelectItem } from "@heroui/react";
import { useI18n } from "@/providers/i18n-provider";
import type { LanguageCode } from "@/types/i18n";

const languageLabels: Record<LanguageCode, string> = {
  en: "English",
  ru: "Русский",
  fr: "Français"
};

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useI18n();

  const handleChange = (value: string | number) => {
    const next = String(value) as LanguageCode;
    if (next === "en" || next === "ru" || next === "fr") {
      setLanguage(next);
    }
  };

  return (
    <Select
      aria-label="Language"
      selectedKeys={[language]}
      className="max-w-[160px]"
      onChange={(event) => handleChange(event.target.value)}
      size="sm"
      classNames={{
        trigger:
          "bg-black text-white border-none min-h-8 h-8 data-[hover=true]:bg-gray-700",
        value: "text-sm",
        listbox: "bg-black text-white",
        popoverContent: "bg-black"
      }}
    >
      {Object.entries(languageLabels).map(([code, label]) => (
        <SelectItem key={code} value={code}>
          {label}
        </SelectItem>
      ))}
    </Select>
  );
};


