"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import CategoryForm from "./CategoryForm";

interface Category {
  id: string;
  name: string;
  description: string;
  parentCategory: string;
  status: 'active' | 'inactive';
  image?: string;
}

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  parentCategories: Category[];
  onSave: (category: Omit<Category, 'id'>) => void;
  locale: string;
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({
  isOpen,
  onClose,
  parentCategories,
  onSave,
  locale
}) => {
  const t = useTranslations("CategoriesPage");
  const tForms = useTranslations("Forms");
  const tCommon = useTranslations("Common");
  
  const [formData, setFormData] = useState<Omit<Category, 'id'>>({
    name: "",
    description: "",
    parentCategory: "",
    status: "active",
    image: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = tForms("required");
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave(formData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: "",
      description: "",
      parentCategory: "",
      status: "active",
      image: ""
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* الهيدر */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {t("addCategoryTitle")}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* المحتوى */}
        <form onSubmit={handleSubmit} className="p-6">
          <CategoryForm
            formData={formData}
            errors={errors}
            parentCategories={parentCategories}
            locale={locale}
            onChange={setFormData}
            onErrorChange={setErrors}
          />

          {/* الأزرار */}
          <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t("categoryForm.cancel")}
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t("categoryForm.save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;