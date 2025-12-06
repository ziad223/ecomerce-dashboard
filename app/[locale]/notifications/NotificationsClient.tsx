'use client';

import React, { useState, useMemo } from "react";
import { useTranslations } from "next-intl";

interface Notification {
  id: string;
  message: string;
  date: string;
  status: "read" | "unread";
}

export default function NotificationsClient() {
  const t = useTranslations("NotificationsPage");

  const notificationsData: Notification[] = [
    { id: "1", message: "تم إنشاء حسابك بنجاح", date: "2025-12-01", status: "read" },
    { id: "2", message: "تم إضافة كوبون جديد", date: "2025-12-03", status: "unread" },
    { id: "3", message: "تم تحديث بياناتك", date: "2025-12-05", status: "unread" },
     { id: "4", message: "تم إنشاء حسابك بنجاح", date: "2025-12-01", status: "read" },
    { id: "5", message: "تم إضافة كوبون جديد", date: "2025-12-03", status: "unread" },
    { id: "6", message: "تم تحديث بياناتك", date: "2025-12-05", status: "unread" },
  ];

  const [notifications, setNotifications] = useState<Notification[]>(notificationsData);
  const [search, setSearch] = useState("");

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) =>
      n.message.toLowerCase().includes(search.toLowerCase())
    );
  }, [notifications, search]);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, status: "read" })));
  };

  return (
    <div className="space-y-6 p-4 md:p-8">
      {/* عنوان + زر */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h1 className="text-3xl font-bold">{t("title")}</h1>
      
      </div>

      

      {/* قائمة الإشعارات */}
      <div className="grid gap-4 md:grid-cols-2 ">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-lg shadow-md border ${
                n.status === "unread" ? " bg-white border-blue-300" : "bg-white border-blue-300"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-sm font-semibold ${
                    n.status === "unread" ? "text-blue-700" : "text-blue-700"
                  }`}
                >
                  {n.status === "unread" ? t("status.unread") : t("status.read")}
                </span>
                <span className="text-xs text-gray-400">{n.date}</span>
              </div>
              <p className="text-gray-800">{n.message}</p>
            </div>
          ))
        ) : (
          <div className="col-span-full p-8 text-center text-gray-500 bg-white rounded-lg shadow-sm">
            {t("noNotifications")}
          </div>
        )}
      </div>
    </div>
  );
}
