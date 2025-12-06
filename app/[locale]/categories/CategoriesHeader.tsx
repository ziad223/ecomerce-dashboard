"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";

interface CategoriesHeaderProps {
  onAddCategory: () => void;
}

const CategoriesHeader: React.FC<CategoriesHeaderProps> = ({ onAddCategory }) => {
  const t = useTranslations("CategoriesPage");
  
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{t("title")}</h1>
        <p className="text-gray-600 mt-1">{t("description")}</p>
      </div>
      
      <button
        onClick={onAddCategory}
        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-5 h-5 ml-2" />
        {t("addCategory")}
      </button>
    </div>
  );
};

export default CategoriesHeader;