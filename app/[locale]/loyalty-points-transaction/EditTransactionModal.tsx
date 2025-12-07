'use client';

import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import { useLocale, useTranslations } from 'next-intl';


interface Props {
  open: boolean;
  transaction: LoyaltyTransaction;
  onClose: () => void;
  onSave: (transaction: LoyaltyTransaction) => void;
}
interface LoyaltyTransaction {
  id: string;
  customerName: string;
  points: number;
  type: 'Earned' | 'Redeemed';
  date: string;
}
export default function EditTransactionModal({ open, transaction, onClose, onSave }: Props) {
  const t = useTranslations('LoyaltyPointsTransaction.edit');
  const [customerName, setCustomerName] = useState(transaction.customerName);
  const [points, setPoints] = useState(transaction.points);
  const [type, setType] = useState<'Earned' | 'Redeemed'>(transaction.type);
  const locale = useLocale()
  useEffect(() => {
    setCustomerName(transaction.customerName);
    setPoints(transaction.points);
    setType(transaction.type);
  }, [transaction]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...transaction, customerName, points, type });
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
            type="number"
            placeholder={t('points')}
            value={points}
            onChange={e => setPoints(Number(e.target.value))}
            className="border p-2 rounded"
            required
          />
          <select
            value={type}
            onChange={e => setType(e.target.value as 'Earned' | 'Redeemed')}
            className="border p-2 rounded"
          >
            <option value="Earned">{t('earned')}</option>
            <option value="Redeemed">{t('redeemed')}</option>
          </select>
          <div className="flex justify-end gap-2 mt-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
              {t('cancel')}
            </button>
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
              {t('save')}
            </button>
          </div>
        </form>
        <button onClick={onClose} className={`absolute ${locale === 'ar' ? 'left-4' : 'right-4'}  top-7 text-gray-500`}>
          <FaTimes />
        </button>
      </div>
    </div>
  );
}
