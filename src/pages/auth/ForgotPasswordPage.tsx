import React, { useState } from 'react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: '', otp: '', password: '', confirm: '' });

  return (
    <div>
      {step === 1 && (
        <form className="space-y-5" onSubmit={e => { e.preventDefault(); setStep(2); }}>
          <h2 className="font-bold text-xl mb-2">Forgot Password</h2>
          <Input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            required
          />
          <Button type="submit" className="w-full">Send OTP</Button>
        </form>
      )}
      {step === 2 && (
        <form className="space-y-5" onSubmit={e => { e.preventDefault(); setStep(3); }}>
          <h2 className="font-bold text-xl mb-2">Enter OTP</h2>
          <Input
            type="text"
            placeholder="6-digit code"
            value={form.otp}
            maxLength={6}
            pattern="[0-9]{6}"
            onChange={e => setForm(f => ({ ...f, otp: e.target.value }))}
            required
          />
          <Button type="submit" className="w-full">Verify OTP</Button>
        </form>
      )}
      {step === 3 && (
        <form className="space-y-5" onSubmit={e => { e.preventDefault(); }}>
          <h2 className="font-bold text-xl mb-2">Reset Password</h2>
          <Input
            type="password"
            placeholder="New password"
            value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            required
          />
          <Input
            type="password"
            placeholder="Confirm password"
            value={form.confirm}
            onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
            required
          />
          <Button type="submit" className="w-full">Reset Password</Button>
        </form>
      )}
    </div>
  );
};

export default ForgotPasswordPage;
