import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';

const mockReceipts = [
  { id: 1, ref: 'RCPT-1001', supplier: 'Acme Inc.', warehouse: 'Main', date: '2023-10-10', status: 'Draft' },
  { id: 2, ref: 'RCPT-1002', supplier: 'Best Goods', warehouse: 'Annex', date: '2023-10-12', status: 'Ready' }
];
const suppliers = ['Acme Inc.', 'Best Goods'];
const warehouses = ['Main', 'Annex'];
const statusList = ['Draft', 'Waiting', 'Ready', 'Done', 'Canceled'];

const ReceiptsPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [receipts] = useState(mockReceipts);
  const [form, setForm] = useState({ supplier: '', date: '', warehouse: '', lines: [ { product: '', expected: '', received: '', uom: '' } ] });

  const filtered = receipts.filter(r => !statusFilter || r.status === statusFilter);
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Receipts</h2>
        <Button onClick={() => setShowModal(true)} size="md">New Receipt</Button>
      </div>
      <Card className="mb-2 px-4 py-3">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-sm text-dark-muted">Status:</span>
          <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-32 text-sm">
            <option value="">All Statuses</option>
            {statusList.map(s => <option key={s}>{s}</option>)}
          </Select>
          {/* Date range: Static display for now */}
          <span className="ml-4 text-sm text-dark-muted">Date:</span>
          <input type="date" className="rounded px-2 py-1 bg-dark-surface text-dark-text border border-dark-border text-sm"/>
          <span className="text-dark-muted mx-2">to</span>
          <input type="date" className="rounded px-2 py-1 bg-dark-surface text-dark-text border border-dark-border text-sm"/>
        </div>
      </Card>
      <Table headers={["Receipt No.", "Supplier", "Warehouse", "Created Date", "Status"]} emptyMessage="No receipts found.">
        {filtered.map(r => (
          <tr key={r.id} className="border-b border-dark-border">
            <td className="py-2 px-4">{r.ref}</td>
            <td className="py-2 px-4">{r.supplier}</td>
            <td className="py-2 px-4">{r.warehouse}</td>
            <td className="py-2 px-4">{r.date}</td>
            <td className="py-2 px-4"><Badge variant={r.status === 'Ready' ? 'yellow' : r.status === 'Done' ? 'green' : r.status === 'Waiting' ? 'blue' : r.status === 'Canceled' ? 'red' : 'gray'}>{r.status}</Badge></td>
          </tr>
        ))}
      </Table>
      {/* Modal for New/Edit Receipt */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Receipt" footer={null}>
        <form className="space-y-4 max-h-[65vh] overflow-auto">
          <Select required value={form.supplier} onChange={e => setForm(f => ({ ...f, supplier: e.target.value }))}>
            <option value="">Supplier</option>
            {suppliers.map(s => <option key={s}>{s}</option>)}
          </Select>
          <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required />
          <Select required value={form.warehouse} onChange={e => setForm(f => ({ ...f, warehouse: e.target.value }))}>
            <option value="">Warehouse</option>
            {warehouses.map(w => <option key={w}>{w}</option>)}
          </Select>
          <div>
            <div className="font-semibold text-dark-muted mb-2 text-sm">Line Items</div>
            <Table headers={["Product", "Expected Qty", "Received Qty", "UOM", ""]}>
              {form.lines.map((line, idx) => (
                <tr key={idx}>
                  <td><Input placeholder="Product" className="w-28" value={line.product} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].product = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Input type="number" placeholder="Expected" className="w-20" value={line.expected} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].expected = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Input type="number" placeholder="Received" className="w-20" value={line.received} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].received = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Input placeholder="UOM" className="w-16" value={line.uom} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].uom = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Button type="button" variant="ghost" onClick={() => setForm(f => ({ ...f, lines: f.lines.filter((_, li) => li !== idx) }))}>Remove</Button></td>
                </tr>
              ))}
            </Table>
            <Button type="button" variant="ghost" size="md" onClick={() => setForm(f => ({ ...f, lines: [...f.lines, { product: '', expected: '', received: '', uom: '' }] }))}>Add line</Button>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button">Save as Draft</Button>
            <Button type="button" variant="primary">Validate</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ReceiptsPage;
