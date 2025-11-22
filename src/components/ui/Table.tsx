import React from 'react';
import clsx from 'clsx';

export interface TableProps {
  headers: React.ReactNode[];
  caption?: string;
  emptyMessage?: string;
  children: React.ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({ headers, caption, emptyMessage, children, className }) => (
  <div className={clsx('overflow-x-auto', className)}>
    <table className="min-w-full bg-dark-surface text-dark-text border border-dark-border rounded-lg">
      {caption && <caption className="caption-top text-dark-muted p-2 mb-2 text-sm">{caption}</caption>}
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={i} className="py-2 px-4 text-left border-b border-dark-border font-medium uppercase text-xs tracking-wider bg-dark-bg text-dark-text">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{React.Children.count(children) ? children : (
        <tr>
          <td className="py-4 px-4 text-center text-dark-muted" colSpan={headers.length}>{emptyMessage || 'No data.'}</td>
        </tr>
      )}</tbody>
    </table>
  </div>
);

export default Table;
