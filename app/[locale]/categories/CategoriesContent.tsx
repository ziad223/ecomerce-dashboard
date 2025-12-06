"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import CategoriesHeader from "./CategoriesHeader";
import CategoriesStats from "./CategoriesStats";
import CategoriesFilters from "./CategoriesFilters";
import CategoriesTable from "./CategoriesTable";
import AddCategoryModal from "./AddCategoryModal";
import EditCategoryModal from "./EditCategoryModal";
import DeleteCategoryModal from "./DeleteCategoryModal";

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

export default function CategoriesContent() {
  const t = useTranslations("CategoriesPage");
  const tAlerts = useTranslations("Alerts");
  
  // بيانات تجريبية
  const initialCategories: Category[] = [
    {
      id: "1",
      name: "إلكترونيات",
      description: "الأجهزة الإلكترونية والحاسوبية",
      parentCategory: "",
      productsCount: 45,
      status: "active",
      createdAt: "2024-01-15",
      image: "https://via.placeholder.com/150"
    },
    {
      id: "2",
      name: "هواتف ذكية",
      description: "الهواتف المحمولة والأجهزة اللوحية",
      parentCategory: "إلكترونيات",
      productsCount: 32,
      status: "active",
      createdAt: "2024-01-14"
    },
    {
      id: "3",
      name: "ملابس",
      description: "الملابس والأزياء",
      parentCategory: "",
      productsCount: 78,
      status: "active",
      createdAt: "2024-01-13"
    },
  ];

  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  
  // إحصائيات
  const totalCategories = categories.length;
  const mainCategories = categories.filter(cat => !cat.parentCategory).length;
  const subCategories = categories.filter(cat => cat.parentCategory).length;
  const totalProducts = categories.reduce((sum, cat) => sum + cat.productsCount, 0);

  // Filter categories
  const filteredCategories = categories.filter(category => {
    const matchesSearch = search 
      ? category.name.toLowerCase().includes(search.toLowerCase()) ||
        category.description.toLowerCase().includes(search.toLowerCase())
      : true;
    
    const matchesFilter = filter === 'all' 
      ? true 
      : filter === 'active' 
        ? category.status === 'active'
        : category.status === 'inactive';
    
    return matchesSearch && matchesFilter;
  });

  // Handlers
  const handleAddCategory = () => {
    setIsAddModalOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setIsEditModalOpen(true);
  };

  const handleDeleteCategory = (category: Category) => {
    setDeletingCategory(category);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = (categoryId: string) => {
    // حذف القسم ومنتجاته الفرعية
    const deleteCategoryAndChildren = (id: string) => {
      // حذف القسم نفسه
      setCategories(prev => prev.filter(cat => cat.id !== id));
      
      // حذف الأقسام الفرعية
      const children = categories.filter(cat => cat.parentCategory === id);
      children.forEach(child => deleteCategoryAndChildren(child.id));
    };
    
    deleteCategoryAndChildren(categoryId);
    
    // إظهار رسالة نجاح
    // هنا يمكنك إضافة toast notification
    console.log(tAlerts("deleteSuccess"));
  };

  const handleViewCategory = (category: Category) => {
    console.log("View category:", category);
  };

  const handleSaveNewCategory = (categoryData: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: Date.now().toString(),
      productsCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCategories(prev => [...prev, newCategory]);
    setIsAddModalOpen(false);
  };

  const handleSaveEditedCategory = (categoryData: Category) => {
    setCategories(prev => 
      prev.map(cat => 
        cat.id === categoryData.id 
          ? { ...cat, ...categoryData }
          : cat
      )
    );
    setIsEditModalOpen(false);
    setEditingCategory(null);
  };

  // Get parent categories for dropdown
  const parentCategories = categories.filter(cat => !cat.parentCategory);

  return (
    <div className="space-y-6">
      {/* الهيدر */}
      <CategoriesHeader onAddCategory={handleAddCategory} />
      
      {/* الإحصائيات */}
      <CategoriesStats
        totalCategories={totalCategories}
        mainCategories={mainCategories}
        subCategories={subCategories}
        totalProducts={totalProducts}
      />
      
      {/* الفلاتر */}
      <CategoriesFilters
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={setRowsPerPage}
      />
      
      {/* الجدول */}
      <CategoriesTable
        categories={filteredCategories}
        onEdit={handleEditCategory}
        onDelete={handleDeleteCategory}
        onView={handleViewCategory}
      />
      
      {/* مودال الإضافة */}
      <AddCategoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        parentCategories={parentCategories}
        onSave={handleSaveNewCategory}
        locale="ar"
      />
      
      {/* مودال التعديل */}
      {editingCategory && (
        <EditCategoryModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingCategory(null);
          }}
          category={editingCategory}
          parentCategories={parentCategories}
          onSave={handleSaveEditedCategory}
          locale="ar"
        />
      )}
      
      {/* مودال الحذف */}
      <DeleteCategoryModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingCategory(null);
        }}
        category={deletingCategory}
        onConfirm={handleConfirmDelete}
        locale="ar"
      />
    </div>
  );
}