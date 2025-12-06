"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { FolderTree, Folder, Package } from "lucide-react";

interface CategoriesStatsProps {
  totalCategories: number;
  mainCategories: number;
  subCategories: number;
  totalProducts: number;
}

const CategoriesStats: React.FC<CategoriesStatsProps> = ({
  totalCategories,
  mainCategories,
  subCategories,
  totalProducts
}) => {
  const t = useTranslations("CategoriesPage");
  
  const stats = [
    {
      title: t("totalCategories"),
      value: totalCategories,
      icon: FolderTree,
      color: "bg-blue-500",
      textColor: "text-blue-600"
    },
    {
      title: t("mainCategories"),
      value: mainCategories,
      icon: Folder,
      color: "bg-emerald-500",
      textColor: "text-emerald-600"
    },
    {
      title: t("subCategories"),
      value: subCategories,
      icon: FolderTree,
      color: "bg-amber-500",
      textColor: "text-amber-600"
    },
    {
      title: t("productsCount"),
      value: totalProducts,
      icon: Package,
      color: "bg-violet-500",
      textColor: "text-violet-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoriesStats;