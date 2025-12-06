'use client';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';

interface AddEditFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  defaultValues?: { name: string; value: string };
}

export default function AddEditForm({ onSubmit, onCancel, defaultValues }: AddEditFormProps) {
  const t = useTranslations('AttributesPage');
  const { register, handleSubmit } = useForm({
    defaultValues: defaultValues || { name: '', value: '' }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block mb-1 font-medium">{t('table.name')}</label>
        <input
          {...register('name')}
          className="w-full border rounded p-2"
          placeholder={t('table.name')}
        />
      </div>
      <div>
        <label className="block mb-1 font-medium">{t('table.value')}</label>
        <input
          {...register('value')}
          className="w-full border rounded p-2"
          placeholder={t('table.value')}
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          {t('modals.cancel')}
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {t('modals.save')}
        </button>
      </div>
    </form>
  );
}
