import type { Metadata } from "next";
import { NextIntlClientProvider, useTranslations } from "next-intl";
import Providers from "@/providers/providers";
import { notFound } from "next/navigation";
import { locales } from "../../navigation";
import { getSettings, getServices, getRegisters, getHome } from "@/lib/serverActions";
import Sidebar from "@/components/sidebar/Sidebar";
import Navbar from "@/components/navbar";
import "../../src/globals.css";

export const metadata: Metadata = {
  title: "لوحة تحكم  ",
  description: "لوحة تحكم  ",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const { locale: currentLocale } = resolvedParams;

  console.log("currentLocale", currentLocale);

  if (!locales.includes(currentLocale as any)) {
    notFound();
  }

  let messages;
  try {
    messages = (await import(`../../messages/${currentLocale}.json`)).default;
  } catch (error) {
    notFound();
  }

  let settingsResponse;
  let servicesResponse;
  let registersResponse;
  let homeResponse;

  try {
    settingsResponse = await getSettings(currentLocale);
    servicesResponse = await getServices(currentLocale);
    registersResponse = await getRegisters(currentLocale);
    homeResponse = await getHome(currentLocale);
  } catch (error) {
    console.log(error);
  }

  const settings = settingsResponse?.data;

  return (
    <NextIntlClientProvider
      locale={currentLocale || "en"}
      messages={messages}
      timeZone="Asia/Dubai"
    >
      <Providers locale={currentLocale || "en"}>
        <DashboardContent 
          locale={currentLocale}
          settings={settings}
        >
          {children}
        </DashboardContent>
      </Providers>
    </NextIntlClientProvider>
  );
}

// مكون داخلي لاستخدام useTranslations
function DashboardContent({ 
  children, 
  locale, 
  settings 
}: { 
  children: React.ReactNode; 
  locale: string; 
  settings: any;
}) {
  const t = useTranslations();

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-gray-100"
    >
      <div className="flex h-screen">
        {/* السايدبار */}
        <Sidebar locale={locale} />
        
        {/* المحتوى الرئيسي */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* النافبار العلوية */}
          <Navbar locale={locale} />
          
          {/* المحتوى المتغير */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
            <div className="bg-white rounded-lg shadow p-4 md:p-6 min-h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}