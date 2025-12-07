'use client';

import React, { useState } from 'react';
import DataTable, { Column } from '@/components/shared/reusableComponents/Table';
import AddOrderModal from './AddOrderModal';
import EditOrderModal from './EditOrderModal'
import DeleteOrderModal from './DeleteOrderModal';
import { Edit, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function OrdersClient() {
    const t = useTranslations('OrdersPage.table');
  const initialOrders: Order[] = [
    { id: '1', customerName: 'Ali', product: 'Laptop', quantity: 2, status: 'Pending', date: '2025-12-01' },
    { id: '2', customerName: 'Sara', product: 'Phone', quantity: 1, status: 'Completed', date: '2025-12-03' },
  ];
interface Order {
  id: string;
  customerName: string;
  product: string;
  quantity: number;
  status: 'Pending' | 'Completed' | 'Canceled';
  date: string;
}
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Order | null>(null);
  const [deleting, setDeleting] = useState<Order | null>(null);

const columns: Column<Order>[] = [
  { key: 'customerName', header: t('customerName'), align: 'left' },
  { key: 'product', header: t('product'), align: 'left' },
  { key: 'quantity', header: t('quantity'), align: 'center' },
  { key: 'status', header: t('status'), align: 'center' },
  { key: 'date', header: t('date'), align: 'center' },
];

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-end">
        <button
          onClick={() => setAddOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          {t('btn')}
        </button>
      </div>

      <DataTable
        columns={columns}
        data={orders}
        actions={(order) => (
          <div className="flex justify-center gap-2">
            <button onClick={() => setEditing(order)} className="p-2 rounded hover:bg-gray-100">
              <Edit className="text-blue-600" />
            </button>
            <button onClick={() => setDeleting(order)} className="p-2 rounded hover:bg-gray-100">
              <Trash2 className="text-red-600" />
            </button>
          </div>
        )}
      />

      {/* Modals */}
      <AddOrderModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={(newOrder) => setOrders(prev => [newOrder, ...prev])}
      />

      {editing && (
        <EditOrderModal
          open={!!editing}
          order={editing}
          onClose={() => setEditing(null)}
          onSave={(updated) => {
            setOrders(prev => prev.map(o => (o.id === updated.id ? updated : o)));
            setEditing(null);
          }}
        />
      )}

      {deleting && (
        <DeleteOrderModal
          open={!!deleting}
          order={deleting}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            setOrders(prev => prev.filter(o => o.id !== deleting.id));
            setDeleting(null);
          }}
        />
      )}
    </div>
  );
}
