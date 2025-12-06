'use client';
import { useTranslations } from 'next-intl';
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
}

export default function ModalDeleteProduct({ isOpen, onClose, onDelete }: Props) {
  if (!isOpen) return null;
const t = useTranslations('ProductsPage')
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-center">{t('modal.deleteTitle')}</h2>
        <p className="text-center mb-6">{t('modal.deleteMessage')}</p>
        <div className="flex justify-center gap-4">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>
            {t('modal.cancel')}
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded" onClick={() => { onDelete(); onClose(); }}>
            {t('modal.delete')}
          </button>
        </div>
      </div>
    </div>
  );
}
