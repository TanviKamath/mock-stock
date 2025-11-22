import React, { useState } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const [form, setForm] = useState({ email: '', password: '', remember: false });

  return (
    <form className="space-y-6">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-bold mb-1">Welcome to StockMaster</h2>
        <p className="text-dark-muted">Sign in to your account</p>
      </div>
      <div className="space-y-3">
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
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={form.remember}
            onChange={e => setForm(f => ({ ...f, remember: e.target.checked }))}
            className="accent-dark-accent"
          />
          Remember me
        </label>
        <Link to="/forgot-password" className="text-dark-accent text-sm hover:underline">Forgot password?</Link>
      </div>
      <Button type="submit" className="w-full">Login</Button>
      <div className="text-center text-sm text-dark-muted pt-2">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="text-dark-accent hover:underline">Sign up</Link>
      </div>
    </form>
  );
};

export default LoginPage;
