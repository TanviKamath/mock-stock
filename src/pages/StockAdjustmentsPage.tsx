import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';

const mockAdjustments = [
  { id: 1, product: 'Widget A', location: 'Main', oldQty: 10, newQty: 8, diff: -2, reason: 'Count error' },
  { id: 2, product: 'Gadget B', location: 'Annex', oldQty: 6, newQty: 7, diff: 1, reason: 'Restocked' }
];
const products = ['Widget A', 'Gadget B'];
const locations = ['Main', 'Annex'];

const StockAdjustmentsPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [adjustments] = useState(mockAdjustments);
  const [form, setForm] = useState({ product: '', location: '', current: 0, counted: '', reason: '' });

  // Mock current quantity on select
  const handleProductChange = (value: string) => {
    setForm(f => ({ ...f, product: value, current: value === 'Widget A' ? 10 : 6, counted: '' }));
  };
  const handleLocationChange = (value: string) => {
    setForm(f => ({ ...f, location: value }));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Stock Adjustments</h2>
        <Button onClick={() => setShowModal(true)} size="md">New Adjustment</Button>
      </div>
      <Table headers={["Adjustment ID", "Product", "Location", "Old Qty", "New Qty", "Difference", "Reason"]} emptyMessage="No adjustments found.">
        {adjustments.map(a => (
          <tr key={a.id} className="border-b border-dark-border">
            <td className="py-2 px-4">ADJ-{a.id}</td>
            <td className="py-2 px-4">{a.product}</td>
            <td className="py-2 px-4">{a.location}</td>
            <td className="py-2 px-4">{a.oldQty}</td>
            <td className="py-2 px-4">{a.newQty}</td>
            <td className="py-2 px-4"><Badge variant={a.diff < 0 ? 'red' : a.diff > 0 ? 'green' : 'gray'}>{a.diff}</Badge></td>
            <td className="py-2 px-4">{a.reason}</td>
          </tr>
        ))}
      </Table>
      {/* Modal for New Adjustment */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Adjustment" footer={null}>
        <form className="space-y-4 max-h-[65vh] overflow-auto">
          <Select required value={form.product} onChange={e => handleProductChange(e.target.value)}>
            <option value="">Select Product</option>
            {products.map(p => <option key={p}>{p}</option>)}
          </Select>
          <Select required value={form.location} onChange={e => handleLocationChange(e.target.value)}>
            <option value="">Select Location</option>
            {locations.map(l => <option key={l}>{l}</option>)}
          </Select>
          <Input label="Current Quantity" value={form.current.toString()} readOnly className="bg-dark-border text-dark-muted" />
          <Input type="number" required placeholder="Counted Quantity" value={form.counted} onChange={e => setForm(f => ({ ...f, counted: e.target.value }))} />
          <textarea required value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Reason" className="w-full px-3 py-2 rounded-md bg-dark-surface text-dark-text border border-dark-border placeholder-dark-muted outline-none transition" rows={2} />
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setShowModal(false)} type="button">Cancel</Button>
            <Button type="button">Save</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StockAdjustmentsPage;

