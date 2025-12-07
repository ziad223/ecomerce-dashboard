"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, Bell, User } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import { sidebarControl } from "../sidebar/sidebarControl";

interface DashboardNavbarProps {
  locale: string;
}

const Navbar: React.FC<DashboardNavbarProps> = ({ locale }) => {
  const t = useTranslations("Dashboard");
  const tCommon = useTranslations("Common");
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, text: "طلب جديد #1234", time: "منذ 5 دقائق" },
    { id: 2, text: "تم إضافة منتج جديد", time: "منذ ساعة" },
    { id: 3, text: "تحديث النظام متاح", time: "منذ يوم" },
  ];

  // دالة لفتح السايدبار
  const handleOpenSidebar = () => {
    sidebarControl.open();
  };

  return (
    <header className={`
      bg-white shadow-sm h-16 px-4 md:px-6 flex items-center justify-between
      ${locale === "ar" ? "pr-0 md:pr-4" : "pl-0 md:pl-4"}
      border-b border-gray-200
    `}>
      <div className="flex items-center gap-4">
        {/* زر المنيو - يشتغل على الموبايل فقط */}
        <button
          onClick={handleOpenSidebar}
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
        {/* زر الإشعارات */}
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
        
        {/* بروفايل المستخدم */}
        <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
            <User size={16} className="text-blue-600" />
          </div>
          <span className="hidden md:inline text-sm font-medium">Admin</span>
        </div>
        
        {/* محدد اللغة */}
        <div className="hidden md:block">
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Navbar;