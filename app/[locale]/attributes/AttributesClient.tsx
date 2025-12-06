'use client'

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Edit, Trash2, Plus } from 'lucide-react';
import DataTable, { Column } from '@/components/shared/reusableComponents/Table';
import AddAttributeModal from './AddAttributeModal';
import EditAttributeModal from './EditAttributeModal';
import DeleteAttributeModal from './DeleteAttributeModal';

export interface Attribute {
  id: string;
  name: string;
  value: string;
}

export default function AttributesClient() {
  const t = useTranslations('AttributesPage');
  const [search, setSearch] = useState('');

  const [attributes, setAttributes] = useState<Attribute[]>([
    { id: '1', name: 'Color', value: 'Red' },
    { id: '2', name: 'Size', value: 'Medium' },
    { id: '3', name: 'Material', value: 'Cotton' }
  ]);

  // State لفتح المودالز
  const [showAdd, setShowAdd] = useState(false);
  const [editAttribute, setEditAttribute] = useState<Attribute | null>(null);
  const [deleteAttribute, setDeleteAttribute] = useState<Attribute | null>(null);

  // فلترة البحث
  const filtered = attributes.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const columns: Column<Attribute>[] = [
    { key: 'name', header: t('table.name') },
    { key: 'value', header: t('table.value') },
    {
      key: 'actions',
      header: t('table.actions'),
      render: (row: Attribute) => (
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={() => setEditAttribute(row)} // فتح مودال التعديل
            className="text-blue-600 hover:text-blue-800"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={() => setDeleteAttribute(row)} // فتح مودال الحذف
            className="text-red-600 hover:text-red-800"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* عنوان */}
      <div>
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <p className="text-gray-500">{t('description')}</p>
      </div>

      {/* البحث والاضافة */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder={t('searchPlaceholder')}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="p-3 rounded border border-gray-300 w-full md:w-1/3"
        />
        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2 hover:bg-green-700"
        >
          <Plus size={18} /> {t('addAttribute')}
        </button>
      </div>

      {/* الجدول */}
      <DataTable columns={columns} data={filtered} emptyMessage={t('noResults')} />

      {/* مودال الاضافة */}
      <AddAttributeModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onSave={(name, value) => {
          setAttributes(prev => [...prev, { id: Date.now().toString(), name, value }]);
          setShowAdd(false);
        }}
      />

      {/* مودال التعديل */}
      <EditAttributeModal
        isOpen={!!editAttribute} // المفتوح لو فيه attribute محدد
        attribute={editAttribute}
        onClose={() => setEditAttribute(null)}
        onSave={(updated) => {
          setAttributes(prev => prev.map(a => a.id === updated.id ? updated : a));
          setEditAttribute(null);
        }}
      />

      {/* مودال الحذف */}
      <DeleteAttributeModal
        isOpen={!!deleteAttribute} // المفتوح لو فيه attribute محدد
        attribute={deleteAttribute}
        onClose={() => setDeleteAttribute(null)}
        onDelete={(id) => {
          setAttributes(prev => prev.filter(a => a.id !== id));
          setDeleteAttribute(null);
        }}
      />
    </div>
  );
}
