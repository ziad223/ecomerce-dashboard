'use client';

import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import { Order } from './OrdersClient';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (order: Order) => void;
}

export default function AddOrderModal({ open, onClose, onAdd }: Props) {
  const t = useTranslations('OrdersPage.add');
  const [customerName, setCustomerName] = useState('');
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<'Pending' | 'Completed' | 'Canceled'>('Pending');
  const [date, setDate] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: Date.now().toString(),
      customerName,
      product,
      quantity,
      status,
      date,
    });
    setCustomerName('');
    setProduct('');
    setQuantity(1);
    setStatus('Pending');
    setDate('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
        <h2 className="text-xl font-bold mb-4">{t('title')}</h2>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={t('customerName')}
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <input
            type="text"
            placeholder={t('product')}
            value={product}
            onChange={e => setProduct(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <input
            type="number"
            placeholder={t('quantity')}
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            className="border p-2 rounded"
            min={1}
            required
          />
          <select
            value={status}
            onChange={e => setStatus(e.target.value as any)}
            className="border p-2 rounded"
          >
            <option value="Pending">{t('pending')}</option>
            <option value="Completed">{t('completed')}</option>
            <option value="Canceled">{t('canceled')}</option>
          </select>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="border p-2 rounded"
            required
          />
          <div className="flex justify-end gap-2 mt-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
              {t('save')}
            </button>
          </div>
        </form>
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-500">
          <FaTimes />
        </button>
      </div>
    </div>
  );
}
