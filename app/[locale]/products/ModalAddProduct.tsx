'use client';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: { name: string; price: number; stock: number; image: string }) => void;
}

export default function ModalAddProduct({ isOpen, onClose, onAdd }: Props) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(0);
  const t = useTranslations('ProductsPage')
  if (!isOpen) return null;

  const handleSubmit = () => {
    onAdd({ name, price, stock, image: 'https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_640,h_452,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{t('modal.addTitle')}</h2>
        <input
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.namePlaceholder')}
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.pricePlaceholder')}
          value={price}
          onChange={e => setPrice(Number(e.target.value))}
        />
        <input
          type="number"
          className="border p-2 mb-3 w-full rounded"
          placeholder={t('modal.stockPlaceholder')}
          value={stock}
          onChange={e => setStock(Number(e.target.value))}
        />
        <div className="flex justify-end gap-2 mt-4">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>
            {t('modal.cancel')}
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={handleSubmit}>
            {t('modal.add')}
          </button>
        </div>
      </div>
    </div>
  );
}
