import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Chip from '../components/ui/Chip';

const mockDeliveries = [
  { id: 1, no: 'DLV-101', customer: 'Contoso', warehouse: 'Main', date: '2023-10-11', status: 'Draft' },
  { id: 2, no: 'DLV-102', customer: 'Northwind', warehouse: 'Annex', date: '2023-10-12', status: 'Pack' },
];
const customers = ['Contoso', 'Northwind'];
const warehouses = ['Main', 'Annex'];
const statusList = ['Draft', 'Pick', 'Pack', 'Validate', 'Done', 'Canceled'];

const DeliveryOrdersPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [deliveries] = useState(mockDeliveries);
  const [form, setForm] = useState({ customer: '', warehouse: '', lines: [ { product: '', qty: '' } ] });

  const filtered = deliveries.filter(d => !statusFilter || d.status === statusFilter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Delivery Orders</h2>
        <Button onClick={() => setShowModal(true)} size="md">New Delivery Order</Button>
      </div>
      <Card className="mb-2 px-4 py-3">
        <div className="flex flex-wrap gap-4 items-center">
          <span className="text-sm text-dark-muted">Status:</span>
          <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="w-32 text-sm">
            <option value="">All Statuses</option>
            {statusList.map(s => <option key={s}>{s}</option>)}
          </Select>
          <span className="ml-4 text-sm text-dark-muted">Date:</span>
          <input type="date" className="rounded px-2 py-1 bg-dark-surface text-dark-text border border-dark-border text-sm"/>
          <span className="text-dark-muted mx-2">to</span>
          <input type="date" className="rounded px-2 py-1 bg-dark-surface text-dark-text border border-dark-border text-sm"/>
        </div>
      </Card>
      <Table headers={["Delivery No.", "Customer", "From Warehouse", "Created Date", "Status"]} emptyMessage="No deliveries found.">
        {filtered.map(d => (
          <tr key={d.id} className="border-b border-dark-border">
            <td className="py-2 px-4">{d.no}</td>
            <td className="py-2 px-4">{d.customer}</td>
            <td className="py-2 px-4">{d.warehouse}</td>
            <td className="py-2 px-4">{d.date}</td>
            <td className="py-2 px-4"><Badge variant={d.status === 'Pack' ? 'yellow' : d.status === 'Done' ? 'green' : d.status === 'Pick' ? 'blue' : d.status === 'Canceled' ? 'red' : 'gray'}>{d.status}</Badge></td>
          </tr>
        ))}
      </Table>
      {/* Modal for New Delivery Order */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Delivery Order" footer={null}>
        <form className="space-y-4 max-h-[65vh] overflow-auto">
          <Select required value={form.customer} onChange={e => setForm(f => ({ ...f, customer: e.target.value }))}>
            <option value="">Customer</option>
            {customers.map(c => <option key={c}>{c}</option>)}
          </Select>
          <Select required value={form.warehouse} onChange={e => setForm(f => ({ ...f, warehouse: e.target.value }))}>
            <option value="">From Warehouse</option>
            {warehouses.map(w => <option key={w}>{w}</option>)}
          </Select>
          {/* Step tags UI for Pick → Pack → Validate */}
          <div className="flex gap-2 mb-2">
            {["Pick","Pack","Validate"].map((tag, i) => <Chip key={tag} color={i===1?'yellow':i===0?'blue':'gray'}>{tag}</Chip>)}
          </div>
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

export default DeliveryOrdersPage;

