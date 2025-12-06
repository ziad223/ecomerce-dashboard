"use client";

import React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Globe } from "lucide-react";
import lang from "@/public/images/lang.png";

const LanguageSelector: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isArabic = pathname.startsWith("/ar");
  const newLocale = isArabic ? "en" : "ar";

  const toggleLanguage = (e: React.MouseEvent) => {
    e.preventDefault();
    const pathWithoutLocale = pathname.replace(/^\/(ar|en)/, "");
    
    // الحفاظ على معلمات البحث
    const queryString = searchParams.toString();
    const queryPart = queryString ? `?${queryString}` : "";
    
    // تحديد المسار للوحة التحكم
    const isDashboard = pathname.includes("/dashboard");
    const newPath = isDashboard ? `/${newLocale}/dashboard` : `/${newLocale}${pathWithoutLocale}`;
    
    window.location.href = `${newPath}${queryPart}`;
  };

  return (
    <a
      href="#"
      onClick={(e) => toggleLanguage(e)}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
    >
      <Globe size={16} />
      <span className="text-sm font-medium">{isArabic ? "EN" : "AR"}</span>
      {/* إذا كنت تريد استخدام الصورة بدلاً من الأيقونة */}
      {/* <Image
        src={lang}
        alt="language"
        className="w-6 h-6"
        width={26}
        height={26}
      /> */}
    </a>
  );
};

export default LanguageSelector;