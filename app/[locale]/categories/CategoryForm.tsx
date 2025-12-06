"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Image as ImageIcon, X } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description: string;
  parentCategory: string;
  status: 'active' | 'inactive';
  image?: string;
}

interface CategoryFormProps {
  formData: Omit<Category, 'id'>;
  errors: Record<string, string>;
  parentCategories: Category[];
  locale: string;
  isEditing?: boolean;
  onChange: (data: Omit<Category, 'id'>) => void;
  onErrorChange: (errors: Record<string, string>) => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({
  formData,
  errors,
  parentCategories,
  locale,
  isEditing = false,
  onChange,
  onErrorChange
}) => {
  const t = useTranslations("CategoriesPage");
  const tForms = useTranslations("Forms");
  const tStatus = useTranslations("Status");
  const tCommon = useTranslations("Common");
  
  const [imagePreview, setImagePreview] = useState<string>(formData.image || "");

  useEffect(() => {
    setImagePreview(formData.image || "");
  }, [formData.image]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    onChange(newFormData);
    
    if (errors[name]) {
      const newErrors = { ...errors };
      delete newErrors[name];
      onErrorChange(newErrors);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        onErrorChange({ ...errors, image: tForms("maxLength", { max: "5MB" }) });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        const newFormData = { ...formData, image: base64String };
        onChange(newFormData);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview("");
    const newFormData = { ...formData, image: "" };
    onChange(newFormData);
  };

  return (
    <div className="space-y-6">
      {/* اسم القسم */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t("categoryForm.name")} *
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder={t("categoryForm.namePlaceholder")}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          dir={locale === "ar" ? "rtl" : "ltr"}
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      {/* الوصف */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t("categoryForm.description")}
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder={t("categoryForm.descriptionPlaceholder")}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          dir={locale === "ar" ? "rtl" : "ltr"}
        />
      </div>

      {/* الصف المزدوج: القسم الرئيسي والحالة */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* القسم الرئيسي */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("categoryForm.parent")}
          </label>
          <select
            name="parentCategory"
            value={formData.parentCategory}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t("categoryForm.parentPlaceholder")}</option>
            {parentCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* الحالة */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t("categoryForm.status")}
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="active">{tStatus("active")}</option>
            <option value="inactive">{tStatus("inactive")}</option>
          </select>
        </div>
      </div>

      {/* رفع الصورة */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t("categoryForm.image")}
        </label>
        
        {imagePreview ? (
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-32 h-32 rounded-lg object-cover mb-4"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
            <input
              type="file"
              id="image-upload"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <label htmlFor="image-upload" className="cursor-pointer">
              <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">{t("categoryForm.chooseImage")}</p>
              <p className="text-sm text-gray-500">{t("categoryForm.dragDrop")}</p>
              <p className="text-xs text-gray-400 mt-2">
                {t("categoryForm.imageTypes")} • {t("categoryForm.imageSize")}
              </p>
            </label>
          </div>
        )}
        
        {errors.image && (
          <p className="mt-1 text-sm text-red-600">{errors.image}</p>
        )}
      </div>
    </div>
  );
};

export default CategoryForm;