import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';

const mockTransfers = [
  { id: 1, from: 'Main', to: 'Annex', lines: 2, status: 'Draft' },
  { id: 2, from: 'Annex', to: 'Spare Room', lines: 1, status: 'Done' }
];
const locations = ['Main', 'Annex', 'Spare Room'];
const statusList = ['Draft', 'Waiting', 'Done', 'Canceled'];

const InternalTransfersPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [transfers] = useState(mockTransfers);
  const [form, setForm] = useState({ from: '', to: '', lines: [ { product: '', qty: '' } ] });

  const filtered = transfers.filter(t => !statusFilter || t.status === statusFilter);
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Internal Transfers</h2>
        <Button onClick={() => setShowModal(true)} size="md">New Transfer</Button>
      </div>
      <Card className="mb-2 px-4 py-3">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-sm text-dark-muted">Status:</span>
          <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-32 text-sm">
            <option value="">All Statuses</option>
            {statusList.map(s => <option key={s}>{s}</option>)}
          </Select>
        </div>
      </Card>
      <Table headers={["Transfer ID", "From Location", "To Location", "# Lines", "Status"]} emptyMessage="No transfers found.">
        {filtered.map(t => (
          <tr key={t.id} className="border-b border-dark-border">
            <td className="py-2 px-4">TR-{t.id}</td>
            <td className="py-2 px-4">{t.from}</td>
            <td className="py-2 px-4">{t.to}</td>
            <td className="py-2 px-4">{t.lines}</td>
            <td className="py-2 px-4"><Badge variant={t.status==='Done'?'green':t.status==='Waiting'?'blue':t.status==='Canceled'?'red':'gray'}>{t.status}</Badge></td>
          </tr>
        ))}
      </Table>
      {/* Modal for New Transfer */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Internal Transfer" footer={null}>
        <form className="space-y-4 max-h-[65vh] overflow-auto">
          <Select required value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))}>
            <option value="">From Location</option>
            {locations.map(l => <option key={l}>{l}</option>)}
          </Select>
          <Select required value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))}>
            <option value="">To Location</option>
            {locations.map(l => <option key={l}>{l}</option>)}
          </Select>
          <div>
            <div className="font-semibold text-dark-muted mb-2 text-sm">Products</div>
            <Table headers={["Product", "Quantity", ""]}>
              {form.lines.map((line, idx) => (
                <tr key={idx}>
                  <td><Input placeholder="Product" className="w-36" value={line.product} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].product = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Input type="number" placeholder="Qty" className="w-20" value={line.qty} onChange={e => setForm(f => { const l=[...f.lines]; l[idx].qty = e.target.value; return { ...f, lines: l }; })}/></td>
                  <td><Button type="button" variant="ghost" onClick={() => setForm(f => ({ ...f, lines: f.lines.filter((_, li) => li !== idx) }))}>Remove</Button></td>
                </tr>
              ))}
            </Table>
            <Button type="button" variant="ghost" size="md" onClick={() => setForm(f => ({ ...f, lines: [...f.lines, { product: '', qty: '' }] }))}>Add product</Button>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InternalTransfersPage;

