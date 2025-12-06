'use client'

import { useState, useEffect } from 'react';
import { Attribute } from './AttributesClient';
import { useTranslations } from 'next-intl';

interface Props {
  isOpen: boolean;
  attribute: Attribute | null;
  onClose: () => void;
  onSave: (updated: Attribute) => void;
}

export default function EditAttributeModal({ isOpen, attribute, onClose, onSave}: Props) {
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const t = useTranslations('AttributesPage')

  useEffect(() => {
    if (attribute) {
      setName(attribute.name);
      setValue(attribute.value);
    }
  }, [attribute]);

  if (!isOpen || !attribute) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{t('modals.editTitle')}</h2>
        <input
          type="text"
          placeholder={t('modals.name')}
          className="border p-2 w-full mb-3 rounded"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder={t('modals.value')}
          className="border p-2 w-full mb-3 rounded"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">{t('modals.cancel')}</button>
          <button onClick={() => onSave({ id: attribute.id, name, value })} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">{t('modals.save')}</button>
        </div>
      </div>
    </div>
  );
}
