"use client";

import React from "react";
import { CheckCircle, ShoppingCart, User, Package, Bell, Settings, Tag, Image as ImageIcon } from "lucide-react";

interface Activity {
  id: number;
  user: string;
  action: string;
  icon: React.ReactNode;
  time: string;
  color: string;
}

const ActivityFeed: React.FC = () => {
  const activities: Activity[] = [
    {
      id: 1,
      user: "أحمد محمود",
      action: "قام بإضافة منتج جديد 'سماعات لاسلكية'",
      icon: <Package className="w-4 h-4" />,
      time: "منذ 5 دقائق",
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      id: 2,
      user: "محمد السيد",
      action: "قام بعمل طلب جديد #1235",
      icon: <ShoppingCart className="w-4 h-4" />,
      time: "منذ ساعة",
      color: "text-blue-600 bg-blue-50"
    },
    {
      id: 3,
      user: "سارة عبدالله",
      action: "قامت بتحديث معلومات حسابها",
      icon: <User className="w-4 h-4" />,
      time: "منذ 3 ساعات",
      color: "text-amber-600 bg-amber-50"
    },
    {
      id: 4,
      user: "خالد أحمد",
      action: "قام بحذف منتج 'شاحن متنقل'",
      icon: <Package className="w-4 h-4" />,
      time: "منذ 5 ساعات",
      color: "text-rose-600 bg-rose-50"
    },
    {
      id: 5,
      user: "نظام البيع",
      action: "تم إضافة كوبون خصم جديد 'SUMMER25'",
      icon: <Tag className="w-4 h-4" />,
      time: "منذ يوم",
      color: "text-violet-600 bg-violet-50"
    },
    {
      id: 6,
      user: "إدارة النظام",
      action: "تم تحديث لافتة الصفحة الرئيسية",
      icon: <ImageIcon className="w-4 h-4" />,
      time: "منذ يومين",
      color: "text-cyan-600 bg-cyan-50"
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">النشاط الأخير</h3>
            <p className="text-sm text-gray-500 mt-1">آخر الأنشطة في النظام</p>
          </div>
          <Bell className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      <div className="p-6 space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors group">
            <div className={`p-2 rounded-lg ${activity.color.split(' ')[1]}`}>
              <div className={activity.color.split(' ')[0]}>
                {activity.icon}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">
                <span className="font-medium">{activity.user}</span> {activity.action}
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-blue-500 transition-colors"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;