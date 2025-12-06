'use client';

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { Edit, Trash2 } from "lucide-react";
import DataTable , {Column} from "@/components/shared/reusableComponents/Table"; 
import ModalAddProduct from "./ModalAddProduct";
import ModalEditProduct from "./ModalEditProduct";
import ModalDeleteProduct from "./ModalDeleteProduct";

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
}

export default function ProductsClient() {
  const t = useTranslations("ProductsPage");

  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Laptop Dell XPS 13', price: 15000, stock: 10, image: 'https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_640,h_452,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png' },
    { id: '2', name: 'iPhone 15 Pro', price: 20000, stock: 0, image: 'https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_640,h_452,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png' },
    { id: '3', name: 'Sony WH-1000XM5', price: 2500, stock: 5, image: 'https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_640,h_452,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png' },
  ]);

  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const columns: Column<Product>[] = [
    {
      key: 'image',
      header: t('table.image'),
      align: 'center',
      render: (_, row) => <img src={row.image} alt={row.name} className="w-16 mx-auto h-16 object-cover rounded" />
    },
    { key: 'name', header: t('table.name'), align: 'left' },
    { key: 'price', header: t('table.price'), align: 'right', render: (v) => `${v} EGP` },
    { key: 'stock', header: t('table.stock'), align: 'right' }
  ];

  const handleAdd = (data: { name: string; price: number; stock: number; image: string }) => {
    setProducts([...products, { ...data, id: Date.now().toString() }]);
  };

  const handleEdit = (data: { name: string; price: number; stock: number; image: string }) => {
    if (!selectedProduct) return;
    setProducts(products.map(p => p.id === selectedProduct.id ? { ...p, ...data } : p));
  };

  const handleDelete = () => {
    if (!selectedProduct) return;
    setProducts(products.filter(p => p.id !== selectedProduct.id));
  };

  return (
    <div className="space-y-6 p-4">
      <div className="flex justify-between items-center">
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          className="border  border-gray-400 outline-none p-2 rounded w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setAddOpen(true)}
        >
          {t('addProduct')}
        </button>
      </div>

      <DataTable
        columns={columns}
        data={filteredProducts}
        actions={(row) => (
          <div className="flex gap-2 justify-center">
          <button onClick={() => { setSelectedProduct(row); setEditOpen(true); }}>
  <Edit className="w-5 h-5 text-yellow-500" />
</button>
            <button onClick={() => { setSelectedProduct(row); setDeleteOpen(true); }}>
              <Trash2 className="w-5 h-5 text-red-500" />
            </button>
          </div>
        )}
        emptyMessage={t('noResults')}
      />

      {/* المودالات */}
      <ModalAddProduct
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(data) => handleAdd({ ...data, image: 'https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_640,h_452,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png' })}
      />

      <ModalEditProduct
  isOpen={editOpen && !!selectedProduct}
  onClose={() => { setEditOpen(false); setSelectedProduct(null); }}
  product={selectedProduct!} // استخدام ! لأنه مؤكد موجود
  onEdit={(data) => {
    handleEdit(data);
    setSelectedProduct(null);
  }}
/>

<ModalDeleteProduct
  isOpen={deleteOpen}
  onClose={() => { setDeleteOpen(false); setSelectedProduct(null); }}
  onDelete={() => {
    handleDelete();
    setSelectedProduct(null);
  }}
/>
    </div>
  );
}
