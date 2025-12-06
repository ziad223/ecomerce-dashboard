"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign 
} from "lucide-react";
import StatCard from "./StatCard";
import RecentOrdersTable from "./RecentOrdersTable";
import TopProductsCard from "./TopProductsCard";

interface DashboardHomeContentProps {
  locale: string;
}

const DashboardHomeContent: React.FC<DashboardHomeContentProps> = ({ locale }) => {
  const t = useTranslations("Dashboard");
  const tStats = useTranslations("Statistics");

  // بيانات الإحصائيات
  const stats = [
    {
      title: tStats("totalUsers"),
      value: "2,847",
      icon: Users,
      iconColor: "text-blue-600",
      iconBgColor: "bg-blue-50",
      trend: { value: 12.5, isPositive: true },
      subtitle: t("activeUsers")
    },
    {
      title: tStats("totalProducts"),
      value: "543",
      icon: Package,
      iconColor: "text-emerald-600",
      iconBgColor: "bg-emerald-50",
      trend: { value: 5.2, isPositive: true },
      subtitle: t("newProducts")
    },
    {
      title: tStats("totalOrders"),
      value: "1,245",
      icon: ShoppingCart,
      iconColor: "text-amber-600",
      iconBgColor: "bg-amber-50",
      trend: { value: 18.3, isPositive: true },
      subtitle: t("pendingOrders")
    },
    {
      title: tStats("revenue"),
      value: "$154,320",
      icon: DollarSign,
      iconColor: "text-violet-600",
      iconBgColor: "bg-violet-50",
      trend: { value: 24.7, isPositive: true },
      subtitle: tStats("thisMonth")
    }
  ];

  return (
    <div className="space-y-6 h-full pb-6">
      {/* العنوان الرئيسي */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          {t("welcome")}، أحمد!
        </h1>
        <p className="text-gray-600">
          {t("dashboardDescription")}
        </p>
      </div>

      {/* بطاقات الإحصائيات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            iconColor={stat.iconColor}
            iconBgColor={stat.iconBgColor}
            trend={stat.trend}
            subtitle={stat.subtitle}
          />
        ))}
      </div>

      {/* الصف الثاني: الطلبات والمنتجات */}
      <div className="grid grid-cols-1 gap-6">
        <div className="h-full">
          <RecentOrdersTable locale={locale} />
        </div>
        
        <div className="h-full">
          <TopProductsCard />
        </div>
      </div>

      {/* موجز إضافي في الأسفل */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 opacity-90" />
            <span className="text-sm opacity-90">{t("activeNow")}</span>
          </div>
          <p className="text-2xl font-bold mb-1">42</p>
          <p className="text-sm opacity-90">{t("activeUsersNow")}</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-8 h-8 opacity-90" />
            <span className="text-sm opacity-90">{t("processing")}</span>
          </div>
          <p className="text-2xl font-bold mb-1">18</p>
          <p className="text-sm opacity-90">{t("ordersInProgress")}</p>
        </div>

        <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-8 h-8 opacity-90" />
            <span className="text-sm opacity-90">{t("lowStock")}</span>
          </div>
          <p className="text-2xl font-bold mb-1">7</p>
          <p className="text-sm opacity-90">{t("needRestocking")}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHomeContent;