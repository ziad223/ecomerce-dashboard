'use client'

import { useTranslations } from 'next-intl';
import { Attribute } from './AttributesClient';

interface Props {
  isOpen: boolean;
  attribute: Attribute | null;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export default function DeleteAttributeModal({ isOpen, attribute, onClose, onDelete}: Props) {
  if (!isOpen || !attribute) return null;
  const t = useTranslations('AttributesPage')

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{t('modals.deleteTitle')}</h2>
        <p className="mb-4">{t('modals.deleteMessage', { name: attribute.name })}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">{t('modals.cancel')}</button>
          <button onClick={() => onDelete(attribute.id)} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">{t('modals.delete')}</button>
        </div>
      </div>
    </div>
  );
}
