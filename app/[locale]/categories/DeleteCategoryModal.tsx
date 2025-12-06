"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { AlertTriangle, X } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description?: string;
  productsCount: number;
}

interface DeleteCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: Category | null;
  onConfirm: (categoryId: string) => void;
  locale: string;
}

const DeleteCategoryModal: React.FC<DeleteCategoryModalProps> = ({
  isOpen,
  onClose,
  category,
  onConfirm,
  locale
}) => {
  const t = useTranslations("CategoriesPage");
  const tAlerts = useTranslations("Alerts");
  const tCommon = useTranslations("Common");

  const handleConfirm = () => {
    if (category) {
      onConfirm(category.id);
      onClose();
    }
  };

  if (!isOpen || !category) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
        {/* الهيدر */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {tAlerts("confirmDeleteTitle")}
                </h2>
                <p className="text-sm text-gray-600 mt-1">{t("deleteCategory")}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* المحتوى */}
        <div className="p-6">
          <div className="mb-6">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-red-800">
                    {tAlerts("confirmDeleteMessage", { name: category.name })}
                  </p>
                  <p className="text-xs text-red-600 mt-1">
                    {category.productsCount > 0 
                      ? `هذا القسم يحتوي على ${category.productsCount} منتج وسيتم حذفها جميعاً`
                      : "هذا القسم لا يحتوي على منتجات"}
                  </p>
                </div>
              </div>
            </div>

            {/* تفاصيل القسم */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">اسم القسم:</span>
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
                </div>
                {category.description && (
                  <div className="flex items-start justify-between">
                    <span className="text-sm text-gray-600">الوصف:</span>
                    <span className="text-sm text-gray-900 text-right max-w-[200px] truncate">
                      {category.description}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">عدد المنتجات:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {category.productsCount} منتج
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ملاحظات مهمة */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">ملاحظات هامة:</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>لا يمكن التراجع عن عملية الحذف بعد تأكيدها</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>سيتم حذف جميع المنتجات المرتبطة بهذا القسم</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-500 mt-1">•</span>
                <span>إذا كان القسم يحتوي على أقسام فرعية، سيتم حذفها أيضاً</span>
              </li>
            </ul>
          </div>

          {/* الأزرار */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {tCommon("cancel")}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <AlertTriangle size={16} />
              {tCommon("confirm")} الحذف
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteCategoryModal;