"use client";

import { siteConfig } from "@/config/site.config";
import { usePathname } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";
import parse from "html-react-parser";
import { useI18n } from "@/providers/i18n-provider";

const PageContent = () => {
  const pathname = usePathname();
  const { pages } = useI18n();

  if (pathname === "/about" && pages?.aboutHtml) {
    const cleanHTML = DOMPurify.sanitize(pages.aboutHtml);
    return <div>{parse(cleanHTML)}</div>;
  }

  const pageContent =
    siteConfig.pagesContent[pathname as keyof typeof siteConfig.pagesContent];

  if (!pageContent) {
    return <div>Страница не найдена</div>;
  }

  const cleanHTML = DOMPurify.sanitize(pageContent.content);

  return <div>{parse(cleanHTML)}</div>;
};

export default PageContent;
