import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';

const movements = [
  { datetime: '2023-10-12 14:50', type: 'Receipt', product: 'Widget A', from: '--', to: 'Main', qty: 8, ref: 'RCPT-1002', user: 'Alice' },
  { datetime: '2023-10-12 15:30', type: 'Delivery', product: 'Widget A', from: 'Main', to: '--', qty: 2, ref: 'DLV-102', user: 'Bob' },
  { datetime: '2023-10-13 09:20', type: 'Transfer', product: 'Widget C', from: 'Annex', to: 'Main', qty: 4, ref: 'TR-005', user: 'Eva' },
];
const docTypes = ['Receipt','Delivery','Transfer','Adjustment'];
const products = ['Widget A','Widget C'];
const warehouses = ['Main', 'Annex'];

const MoveHistoryPage: React.FC = () => {
  const [type, setType] = useState('');
  const [product, setProduct] = useState('');
  const [wh, setWh] = useState('');
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end gap-4 mb-4">
        <div>
          <label className="block text-xs mb-1 text-dark-muted">Product</label>
          <Select className="w-32" value={product} onChange={e => setProduct(e.target.value)}>
            <option value="">All</option>
            {products.map(p => <option key={p}>{p}</option>)}
          </Select>
        </div>
        <div>
          <label className="block text-xs mb-1 text-dark-muted">Type</label>
          <Select className="w-32" value={type} onChange={e => setType(e.target.value)}>
            <option value="">All</option>
            {docTypes.map(t => <option key={t}>{t}</option>)}
          </Select>
        </div>
        <div>
          <label className="block text-xs mb-1 text-dark-muted">Warehouse</label>
          <Select className="w-32" value={wh} onChange={e => setWh(e.target.value)}>
            <option value="">All</option>
            {warehouses.map(w => <option key={w}>{w}</option>)}
          </Select>
        </div>
        <div>
          <label className="block text-xs mb-1 text-dark-muted">Date</label>
          <div className="flex items-center gap-2">
            <Input type="date" className="w-28"/>
            <span className="text-dark-muted">to</span>
            <Input type="date" className="w-28"/>
          </div>
        </div>
      </div>
      <Table headers={["Date & Time", "Type", "Product", "From", "To", "Qty", "Reference", "User"]} emptyMessage="No movements found.">
        {movements.filter(row =>
          (!type || row.type === type) &&
          (!product || row.product === product) &&
          (!wh || row.from === wh || row.to === wh)
        ).map((row, idx) => (
          <tr key={idx} className="border-b border-dark-border">
            <td className="py-2 px-4">{row.datetime}</td>
            <td className="py-2 px-4"><Badge variant={row.type === 'Receipt' ? 'blue' : row.type === 'Delivery' ? 'yellow' : row.type === 'Transfer' ? 'green' : 'gray'}>{row.type}</Badge></td>
            <td className="py-2 px-4">{row.product}</td>
            <td className="py-2 px-4">{row.from}</td>
            <td className="py-2 px-4">{row.to}</td>
            <td className="py-2 px-4">{row.qty}</td>
            <td className="py-2 px-4">{row.ref}</td>
            <td className="py-2 px-4">{row.user}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
};

export default MoveHistoryPage;

