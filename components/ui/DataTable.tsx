interface Column<T> {
  key: string;
  label: string;
  render?: (value: unknown, row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  className?: string;
  emptyMessage?: string;
}

export function DataTable<T>({ columns, data, className, emptyMessage = 'لا توجد بيانات' }: DataTableProps<T>) {
  if (!data.length) {
    return (
      <div className={`rounded-lg border border-line bg-card p-8 ${className || ''}`}>
        <div className="text-center text-muted">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className={`rounded-lg border border-line bg-card overflow-hidden ${className || ''}`}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-line bg-card/50">
            {columns.map((col) => (
              <th key={col.key} className="text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm divide-y divide-line">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-card/50 transition">
              {columns.map((col) => {
                const value = row[col.key as keyof T];
                return (
                  <td key={col.key} className="px-4 py-3 text-ink">
                    {col.render ? col.render(value, row) : String(value ?? '')}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
