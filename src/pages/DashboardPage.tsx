import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Badge from '../components/ui/Badge';
import Chip from '../components/ui/Chip';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const kpis = [
  { label: 'Total Products in Stock', value: 2450 },
  { label: 'Low Stock / Out of Stock', value: 17 },
  { label: 'Pending Receipts', value: 3 },
  { label: 'Pending Deliveries', value: 2 },
  { label: 'Internal Transfers Scheduled', value: 5 },
];

const movements = [
  { date: '2023-10-12', type: 'Receipt', ref: 'RCPT-1004', status: 'Done', warehouse: 'Main', user: 'Alice' },
  { date: '2023-10-12', type: 'Delivery', ref: 'DLV-2033', status: 'Ready', warehouse: 'Annex', user: 'Bob' },
  { date: '2023-10-11', type: 'Transfer', ref: 'TR-4450', status: 'Waiting', warehouse: 'Main', user: 'Eva' },
  { date: '2023-10-10', type: 'Adjustment', ref: 'ADJ-9211', status: 'Draft', warehouse: 'Main', user: 'Admin' },
  { date: '2023-10-10', type: 'Receipt', ref: 'RCPT-1003', status: 'Done', warehouse: 'Annex', user: 'Bob' },
  { date: '2023-10-09', type: 'Delivery', ref: 'DLV-2032', status: 'Canceled', warehouse: 'Main', user: 'Alice' },
  { date: '2023-10-08', type: 'Transfer', ref: 'TR-4449', status: 'Done', warehouse: 'Annex', user: 'Eva' },
  { date: '2023-10-08', type: 'Adjustment', ref: 'ADJ-9210', status: 'Done', warehouse: 'Main', user: 'Admin' },
  { date: '2023-10-07', type: 'Delivery', ref: 'DLV-2031', status: 'Waiting', warehouse: 'Annex', user: 'Alice' },
  { date: '2023-10-06', type: 'Receipt', ref: 'RCPT-1002', status: 'Ready', warehouse: 'Main', user: 'Bob' },
];

const docTypes = ['Receipt', 'Delivery', 'Transfer', 'Adjustment'];
const statusList = ['Draft', 'Waiting', 'Ready', 'Done', 'Canceled'];
const warehouses = ['Main', 'Annex'];

const DashboardPage: React.FC = () => {
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [whFilter, setWhFilter] = useState('');

  const filteredMovements = movements.filter(m =>
    (typeFilter.length === 0 || typeFilter.includes(m.type)) &&
    (!statusFilter || m.status === statusFilter) &&
    (!whFilter || m.warehouse === whFilter)
  );

  return (
    <div className="space-y-8">
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((k, i) => (
          <Card key={i} className="p-6 flex flex-col items-center justify-center">
            <div className="text-3xl font-bold mb-2">{k.value}</div>
            <div className="text-dark-muted text-sm text-center">{k.label}</div>
          </Card>
        ))}
      </div>
      {/* Filter Bar */}
      <Card className="mb-2 px-4 py-3">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-1">
            <span className="text-sm text-dark-muted mr-2">Type:</span>
            {docTypes.map(type => (
              <Chip
                key={type}
                color={typeFilter.includes(type) ? 'blue' : 'default'}
                onRemove={typeFilter.includes(type) ? () => setTypeFilter(f => f.filter(t => t !== type)) : undefined}
                onClick={() => !typeFilter.includes(type) && setTypeFilter(f => [...f, type])}
                tabIndex={0}
                role="button"
                className={typeFilter.includes(type) ? '!bg-blue-600 !text-white' : ''}
              >{type}</Chip>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-dark-muted">Status:</span>
            <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-32 text-sm">
              <option value="">All</option>
              {statusList.map(st => <option key={st}>{st}</option>)}
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-dark-muted">Warehouse:</span>
            <Select value={whFilter} onChange={e => setWhFilter(e.target.value)} className="w-28 text-sm">
              <option value="">All</option>
              {warehouses.map(w => <option key={w}>{w}</option>)}
            </Select>
          </div>
          {(typeFilter.length > 0 || statusFilter || whFilter) && (
            <Button size="md" variant="ghost" className="ml-2 px-3" onClick={() => { setTypeFilter([]); setStatusFilter(''); setWhFilter(''); }}>
              Clear
            </Button>
          )}
        </div>
      </Card>
      {/* Table */}
      <Table
        headers={["Date", "Type", "Reference ID", "Status", "Warehouse", "User"]}
        emptyMessage="No inventory movement found."
      >
        {filteredMovements.map((row, idx) => (
          <tr key={idx} className="border-b border-dark-border">
            <td className="py-2 px-4 whitespace-nowrap">{row.date}</td>
            <td className="py-2 px-4"><Badge variant={row.type === 'Receipt' ? 'blue' : row.type === 'Delivery' ? 'yellow' : row.type === 'Transfer' ? 'green' : 'gray'}>{row.type}</Badge></td>
            <td className="py-2 px-4">{row.ref}</td>
            <td className="py-2 px-4"><Badge variant={row.status === 'Ready' ? 'yellow' : row.status === 'Done' ? 'green' : row.status === 'Waiting' ? 'blue' : row.status === 'Canceled' ? 'red' : 'gray'}>{row.status}</Badge></td>
            <td className="py-2 px-4">{row.warehouse}</td>
            <td className="py-2 px-4">{row.user}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

export default DashboardPage;
