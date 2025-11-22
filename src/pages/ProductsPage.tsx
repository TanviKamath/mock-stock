import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

const mockProducts = [
  { id: 1, name: 'Widget A', sku: 'WGT-A', category: 'Widgets', uom: 'pcs', stock: 12, low: true },
  { id: 2, name: 'Gadget B', sku: 'GDT-B', category: 'Gadgets', uom: 'box', stock: 32, low: false },
  { id: 3, name: 'Widget C', sku: 'WGT-C', category: 'Widgets', uom: 'pcs', stock: 2, low: true },
];
const categories = ['Widgets', 'Gadgets'];
const locations = [
  { location: 'Main Warehouse', qty: 7 },
  { location: 'Spare Room', qty: 5 },
];

const ProductsPage: React.FC = () => {
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [selected, setSelected] = useState<number|null>(null);
  const [products, setProducts] = useState(mockProducts);
  
  const filtered = products.filter(p => (
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())) &&
    (!category || p.category === category)
  ));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Products</h2>
        <Button onClick={() => setShowAdd(true)} size="md">Add Product</Button>
      </div>
      <Card className="mb-2 px-4 py-3">
        <div className="flex flex-wrap gap-4 items-center">
          <Input
            className="w-48 text-sm"
            placeholder="Search name/SKU"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Select className="w-32 text-sm" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </Select>
        </div>
      </Card>
      <Table
        headers={["Product Name", "SKU", "Category", "Unit", "Total Stock", "Low Stock"]}
        emptyMessage="No products found."
      >
        {filtered.map((p, i) => (
          <tr key={p.id} className="border-b border-dark-border hover:bg-dark-surface cursor-pointer" onClick={() => setSelected(p.id)}>
            <td className="py-2 px-4 font-medium">{p.name}</td>
            <td className="py-2 px-4">{p.sku}</td>
            <td className="py-2 px-4">{p.category}</td>
            <td className="py-2 px-4">{p.uom}</td>
            <td className="py-2 px-4">{p.stock}</td>
            <td className="py-2 px-4">
              {p.low ? <Badge variant="red">Low</Badge> : null}
            </td>
          </tr>
        ))}
      </Table>
      {/* Modal for Add Product */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Product">
        <form className="space-y-4">
          <Input placeholder="Product Name" required />
          <Input placeholder="SKU / Code" required />
          <Select required>
            <option value="">Category</option>
            {categories.map(c => <option key={c}>{c}</option>)}
          </Select>
          <Input placeholder="Unit of Measure" required />
          <Input type="number" placeholder="Initial Stock (optional)" min={0} />
          <div className="flex justify-end pt-2 gap-2">
            <Button type="button" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
      {/* Stock per Location panel */}
      {selected && (
        <Card className="fixed top-20 right-8 w-72 z-40">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Stock per Location</span>
            <Button size="md" variant="ghost" onClick={() => setSelected(null)}>Close</Button>
          </div>
          <Table headers={["Location", "Quantity"]}>
            {locations.map((l, idx) => (
              <tr key={idx}><td className="py-2 px-4">{l.location}</td><td className="py-2 px-4">{l.qty}</td></tr>
            ))}
          </Table>
        </Card>
      )}
    </div>
  );
};

export default ProductsPage;
