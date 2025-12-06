"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, Search, Bell, User, X } from "lucide-react";
import LanguageSelector from "./LanguageSelector";

interface DashboardNavbarProps {
  locale: string;
}

const Navbar: React.FC<DashboardNavbarProps> = ({ locale }) => {
  const t = useTranslations("Dashboard");
  const tCommon = useTranslations("Common");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, text: "طلب جديد #1234", time: "منذ 5 دقائق" },
    { id: 2, text: "تم إضافة منتج جديد", time: "منذ ساعة" },
    { id: 3, text: "تحديث النظام متاح", time: "منذ يوم" },
  ];

  return (
    <header className={`
      bg-white shadow-sm h-16 px-4 md:px-6 flex items-center justify-between
      ${locale === "ar" ? "pr-0 md:pr-4" : "pl-0 md:pl-4"}
      border-b border-gray-200
    `}>
      <div className="flex items-center gap-4">
        <button
          onClick={() => {}}
          className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>
        
        <h1 className="text-lg md:text-xl font-semibold text-gray-800">
          {t("dashboard")}
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search 
            className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400`}
            size={20} 
            style={locale === "ar" ? { left: "12px" } : { right: "12px" }}
          />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            className={`
              pl-10 pr-4 py-2 bg-gray-100 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500
              ${locale === "ar" ? "text-right pr-10 pl-4" : "text-left"}
            `}
            dir={locale === "ar" ? "rtl" : "ltr"}
          />
        </div>
        
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMobileSearchOpen(true)}
        >
          <Search size={20} />
        </button>
        
        <div className="relative">
          <button 
            className="relative p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          {notificationsOpen && (
            <div className={`
              absolute top-full mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 
              ${locale === "ar" ? "right-0" : "left-0"} z-50
            `}>
              <div className="p-3 border-b border-gray-200">
                <h3 className="font-semibold">الإشعارات</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                  >
                    <p className="text-sm">{notification.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-gray-200">
                <button className="text-sm text-blue-600 hover:text-blue-800 w-full text-center">
                  {tCommon("viewAll")}
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <User size={16} className="text-blue-600" />
          </div>
          <span className="hidden md:inline text-sm font-medium">Admin</span>
        </div>
        
        <div className="hidden md:block">
          <LanguageSelector />
        </div>
      </div>
      
      {mobileSearchOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md mt-16 p-4">
            <div className="flex items-center gap-2 mb-4">
              <Search size={20} className="text-gray-400" />
              <input
                type="text"
                placeholder={t("searchPlaceholder")}
                className="flex-1 p-2 border-b focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <button 
                onClick={() => setMobileSearchOpen(false)}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;