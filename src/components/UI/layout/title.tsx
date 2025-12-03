"use client";

import { siteConfig } from "@/config/site.config";
import { usePathname } from "next/navigation";
import { useI18n } from "@/providers/i18n-provider";

const Title = () => {
  const pathname = usePathname();
  const { sections, branding } = useI18n();

  let pageTitle: string = siteConfig.title;

  if (sections) {
    if (pathname === "/") pageTitle = sections.recipes;
    else if (pathname === "/ingredients") pageTitle = sections.ingredients;
    else if (pathname === "/about") pageTitle = sections.aboutUs;
    else pageTitle = branding?.tatarCuisine ?? siteConfig.title;
  } else {
    const currentNavItem = siteConfig.navItems.find(
      (item) => item.href === pathname
    );

    pageTitle = currentNavItem ? currentNavItem.label : siteConfig.title;
  }

  return (
    <div className="w-full flex justify-center my-6">
      <h1 className="text-3xl font-bold">{pageTitle}</h1>
    </div>
  );
};

export default Title;
