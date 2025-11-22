import React, { useState } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  return (
    <form className="space-y-6">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-bold mb-1">Create your StockMaster account</h2>
      </div>
      <div className="space-y-3">
        <Input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          required
        />
        <Input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          required
        />
        <Input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          required
        />
        <Input
          type="password"
          placeholder="Confirm Password"
          value={form.confirm}
          onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
          required
        />
      </div>
      <Button type="submit" className="w-full">Sign Up</Button>
      <div className="text-center text-sm text-dark-muted pt-2">
        Already have an account?{' '}
        <Link to="/login" className="text-dark-accent hover:underline">Login</Link>
      </div>
    </form>
  );
};

export default SignupPage;
