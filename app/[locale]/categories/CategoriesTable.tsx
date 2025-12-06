"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Edit, Trash2 } from "lucide-react";
import DataTable , {Column} from "@/components/shared/reusableComponents/Table";
import Image from "next/image";

interface Category {
  id: string;
  name: string;
  description: string;
  parentCategory: string;
  productsCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
  image?: string;
}

interface CategoriesTableProps {
  categories: Category[];
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
  onView: (category: Category) => void;
}

const CategoriesTable: React.FC<CategoriesTableProps> = ({
  categories,
  onEdit,
  onDelete,
  onView
}) => {
  const t = useTranslations("CategoriesPage");
  const tStatus = useTranslations("Status");

  const columns: Column<Category>[] = [
    {
      key: "name",
      header: t("categoryName"),
      width: "25%",
      align: "right",
      render: (value, row) => (
        <div className="flex items-center">
          {row.image ? (
            <Image
            width={30}
            height={30}
              src='https://png.pngtree.com/png-vector/20221125/ourmid/pngtree-no-image-available-icon-flatvector-illustration-pic-design-profile-vector-png-image_40966566.jpg'
              alt={row.name}
              className="w-10 h-10 rounded-lg object-cover ml-3"
            />
          ) : (
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center ml-3">
              <span className="text-blue-600 font-medium">
                {row.name.charAt(0)}
              </span>
            </div>
          )}
          <div className="text-right">
            <p className="font-medium text-gray-900">{row.name}</p>
            <p className="text-xs text-gray-500 truncate max-w-[200px]">
              {row.description}
            </p>
          </div>
        </div>
      )
    },
    {
      key: "parentCategory",
      header: t("parentCategory"),
      width: "15%",
      align: "right",
      render: (value) => (
        <span className="text-gray-700">
          {value || <span className="text-gray-400">-</span>}
        </span>
      )
    },
    {
      key: "productsCount",
      header: t("productsCount"),
      width: "15%",
      align: "center",
      render: (value) => (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
          {value}
        </span>
      )
    },
    {
      key: "status",
      header: t("status"),
      width: "15%",
      align: "center",
      render: (value) => (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
          value === 'active' 
            ? 'bg-emerald-100 text-emerald-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {tStatus(value)}
        </span>
      )
    },
    {
      key: "createdAt",
      header: t("createdAt"),
      width: "15%",
      align: "right",
      render: (value) => (
        <span className="text-gray-700">{value}</span>
      )
    }
  ];

  const actions = (row: Category) => (
    <div className="flex items-center justify-center gap-2">
 
      <button
        onClick={(e) => {
          e.stopPropagation();
          onEdit(row);
        }}
        className="p-2 text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors"
        title={t("editCategory")}
      >
        <Edit size={18} />
      </button>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(row);
        }}
        className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
        title={t("deleteCategory")}
      >
        <Trash2 size={18} />
      </button>
    </div>
  );

  return (
    <DataTable<Category>
      columns={columns}
      data={categories}
      actions={actions}
      emptyMessage={t("noCategories")}
      className="shadow-sm"
    />
  );
};

export default CategoriesTable;