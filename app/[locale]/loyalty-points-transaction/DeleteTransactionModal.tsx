'use client';

import React from 'react';
import { FaTimes } from 'react-icons/fa';
import { useLocale, useTranslations } from 'next-intl';


interface Props {
  open: boolean;
  transaction: LoyaltyTransaction;
  onClose: () => void;
  onConfirm: () => void;
}

interface LoyaltyTransaction {
  id: string;
  customerName: string;
  points: number;
  type: 'Earned' | 'Redeemed';
  date: string;
}
export default function DeleteTransactionModal({ open, transaction, onClose, onConfirm }: Props) {
  const t = useTranslations('LoyaltyPointsTransaction.delete');
  const locale = useLocale();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg w-full max-w-sm p-6 relative">
        <h2 className="text-xl font-bold mb-4">{t('title')}</h2>
        <p>{t('confirm')} <strong>{transaction.customerName}</strong>?</p>
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 border rounded">{t('cancel')}</button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded">{t('delete')}</button>
        </div>
        <button onClick={onClose} className={`absolute ${locale === 'ar' ? 'left-4' : 'right-4'}  top-7 text-gray-500`}>
            <FaTimes /></button>
      </div>
    </div>
  );
}
