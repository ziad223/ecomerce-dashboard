'use client';

export interface Column<T> {
  key: string;
  header: string;
  width?: string;
  render?: (value: any, row: T) => React.ReactNode;
  align?: 'right' | 'left' | 'center';
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  actions?: (row: T) => React.ReactNode;
  emptyMessage?: string;
  className?: string;
}

export default function DataTable<T extends { id: string }>({
  columns,
  data,
  actions,
  emptyMessage = 'لا توجد بيانات',
  className = ''
}: DataTableProps<T>) {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 overflow-hidden ${className}`}>
      {/* الجدول */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* الهيدر */}
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`
                    p-3 
                    text-sm font-medium text-gray-600 
                    ${col.width ? `w-[${col.width}]` : ''}
                    ${col.align === 'center' ? 'text-center' : col.align === 'left' ? 'text-left' : 'text-right'}
                    whitespace-nowrap
                  `}
                >
                  <div className={`
                    ${col.align === 'center' ? 'justify-center' : col.align === 'left' ? 'justify-start' : 'justify-end'}
                    ${col.align === 'center' ? 'text-center' : col.align === 'left' ? 'text-left' : 'text-right'}
                  `}>
                    {col.header}
                  </div>
                </th>
              ))}
              
              {actions && (
                <th className="p-3 text-sm font-medium text-gray-600 text-center whitespace-nowrap">
                  الإجراءات
                </th>
              )}
            </tr>
          </thead>
          
          {/* البودي */}
          <tbody className="divide-y divide-gray-200">
            {data.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gray-50 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`
                      p-3 
                      ${col.align === 'center' ? 'text-center' : col.align === 'left' ? 'text-left' : 'text-right'}
                      text-sm text-gray-700
                    `}
                  >
                    {col.render ? col.render(row[col.key as keyof T], row) : String(row[col.key as keyof T] || '')}
                  </td>
                ))}
                
                {actions && (
                  <td className="p-3 text-center">
                    {actions(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* رسالة فارغة */}
      {data.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          {emptyMessage}
        </div>
      )}
    </div>
  );
}