'use client';
import { useTranslations } from 'next-intl';
import React, { useState, useEffect } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  product: { id: string; name: string; price: number; stock: number; image: string };
  onEdit: (data: { name: string; price: number; stock: number; image: string }) => void;
}

export default function ModalEditProduct({ isOpen, onClose, product, onEdit }: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);
const t = useTranslations('ProductsPage')
  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
      setStock(product.stock);
    }
  }, [product]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onEdit({ name, price, stock, image: product.image });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{t('modal.editTitle')}</h2>
        <input
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.namePlaceholder')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.pricePlaceholder')}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <input
          type="number"
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.stockPlaceholder')}
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
        />
        <div className="flex justify-end gap-2 mt-4">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>
            {t('modal.cancel')}
          </button>
          <button className="px-4 py-2 bg-yellow-500 text-white rounded" onClick={handleSubmit}>
            {t('modal.edit')}
          </button>
        </div>
      </div>
    </div>
  );
}
