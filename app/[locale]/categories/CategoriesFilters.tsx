"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Search, Filter } from "lucide-react";

interface CategoriesFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  filter: string;
  onFilterChange: (value: string) => void;
  rowsPerPage: number;
  onRowsPerPageChange: (value: number) => void;
  totalItems?: number;
  showResultsCount?: boolean;
}

const CategoriesFilters: React.FC<CategoriesFiltersProps> = ({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  rowsPerPage,
  onRowsPerPageChange,
  totalItems = 0,
  showResultsCount = true
}) => {
  const t = useTranslations("CategoriesPage");
  
  // خيارات عدد الصفوف في كل صفحة
  const rowsPerPageOptions = [5, 10, 20, 50];
  
  // خيارات التصفية (يمكن تعديلها حسب احتياجاتك)
  const filterOptions = [
    { value: "all", label: t("filters.all") || "All" },
    { value: "active", label: t("filters.active") || "Active" },
    { value: "inactive", label: t("filters.inactive") || "Inactive" },
    { value: "popular", label: t("filters.popular") || "Popular" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* قسم البحث */}
        <div className="flex-1">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t("searchPlaceholder") || "Search categories..."}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              aria-label={t("searchAriaLabel") || "Search categories"}
            />
            {search && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                aria-label={t("clearSearch") || "Clear search"}
              >
                <span className="text-gray-400 hover:text-gray-600 text-sm">×</span>
              </button>
            )}
          </div>
        </div>

        {/* قسم التصفية وعدد الصفوف */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* تصفية الحالة */}
          <div className="relative">
           
            
          </div>

      

        </div>
      </div>

     
    </div>
  );
};

export default CategoriesFilters;