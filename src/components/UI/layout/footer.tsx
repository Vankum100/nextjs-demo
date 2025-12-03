"use client";

import { layoutConfig } from "@/config/layout.config";
import { siteConfig } from "@/config/site.config";
import { useI18n } from "@/providers/i18n-provider";

const Footer = () => {
  const { branding } = useI18n();

  return (
    <footer
      className="w-full flex items-center justify-center py-3"
      style={{ height: layoutConfig.footerHeight }}
    >
      <p>{branding?.description ?? siteConfig.description}</p>
    </footer>
  );
};

export default Footer;


