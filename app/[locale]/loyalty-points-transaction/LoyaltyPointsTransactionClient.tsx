'use client';

import React, { useState } from 'react';
import DataTable, { Column } from '@/components/shared/reusableComponents/Table';
import AddTransactionModal from './AddTransactionModal';
import EditTransactionModal from './EditTransactionModal';
import DeleteTransactionModal from './DeleteTransactionModal';
import { Edit, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
interface LoyaltyTransaction {
  id: string;
  customerName: string;
  points: number;
  type: 'Earned' | 'Redeemed';
  date: string;
}
export default function LoyaltyPointsTransactionClient() {
  const t = useTranslations('LoyaltyPointsTransaction');
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([
    { id: '1', customerName: 'John Doe', points: 100, type: 'Earned', date: '2025-12-01' },
    { id: '2', customerName: 'Jane Smith', points: 50, type: 'Redeemed', date: '2025-12-03' },
  ]);

  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<LoyaltyTransaction | null>(null);
  const [deleting, setDeleting] = useState<LoyaltyTransaction | null>(null);

  const columns: Column<LoyaltyTransaction>[] = [
    { key: 'customerName', header: t('customerName'), align: 'left' },
    { key: 'points', header: t('points'), align: 'center' },
    { key: 'type', header: t('type'), align: 'center' },
    { key: 'date', header: t('date'), align: 'center' },
  ];

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-end">
        <button onClick={() => setAddOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          {t('addTransaction')}
        </button>
      </div>

      <DataTable
        columns={columns}
        data={transactions}
        actions={transaction => (
          <div className="flex justify-center gap-2">
            <button onClick={() => setEditing(transaction)} className="p-2 rounded hover:bg-gray-100">
              <Edit className="text-blue-600" />
            </button>
            <button onClick={() => setDeleting(transaction)} className="p-2 rounded hover:bg-gray-100">
              <Trash2 className="text-red-600" />
            </button>
          </div>
        )}
      />

      {/* Modals */}
      <AddTransactionModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onAdd={newTransaction => setTransactions(prev => [newTransaction, ...prev])}
      />

      {editing && (
        <EditTransactionModal
          open={!!editing}
          transaction={editing}
          onClose={() => setEditing(null)}
          onSave={updated => {
            setTransactions(prev => prev.map(t => t.id === updated.id ? updated : t));
            setEditing(null);
          }}
        />
      )}

      {deleting && (
        <DeleteTransactionModal
          open={!!deleting}
          transaction={deleting}
          onClose={() => setDeleting(null)}
          onConfirm={() => {
            setTransactions(prev => prev.filter(t => t.id !== deleting.id));
            setDeleting(null);
          }}
        />
      )}
    </div>
  );
}
