"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { X, Upload, Image as ImageIcon } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description: string;
  parentCategory: string;
  status: 'active' | 'inactive';
  image?: string;
}

interface AddEditCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: Category | null;
  parentCategories: Category[];
  onSave: (category: Omit<Category, 'id'> & { id?: string }) => void;
  locale: string;
}

const AddEditCategoryModal: React.FC<AddEditCategoryModalProps> = ({
  isOpen,
  onClose,
  category,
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
  
  const [imagePreview, setImagePreview] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description,
        parentCategory: category.parentCategory,
        status: category.status,
        image: category.image || ""
      });
      setImagePreview(category.image || "");
    } else {
      setFormData({
        name: "",
        description: "",
        parentCategory: "",
        status: "active",
        image: ""
      });
      setImagePreview("");
    }
    setErrors({});
  }, [category, isOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: tForms("maxLength", { max: "5MB" }) }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        setFormData(prev => ({ ...prev, image: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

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

    if (category) {
      onSave({ ...formData, id: category.id });
    } else {
      onSave(formData);
    }
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* الهيدر */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {category ? t("editCategoryTitle") : t("addCategoryTitle")}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* المحتوى */}
        <form onSubmit={handleSubmit} className="p-6">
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
                  <option value="active">{("active")}</option>
                  <option value="inactive">{("inactive")}</option>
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
                    onClick={() => {
                      setImagePreview("");
                      setFormData(prev => ({ ...prev, image: "" }));
                    }}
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

          {/* الأزرار */}
          <div className="flex items-center justify-end gap-3 pt-6 mt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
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

export default AddEditCategoryModal;