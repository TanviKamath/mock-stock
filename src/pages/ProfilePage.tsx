import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const user = { name: 'Admin User', email: 'admin@stockmaster.com', role: 'Administrator', avatar: 'https://i.pravatar.cc/80?u=stockmaster-profile' };

const ProfilePage: React.FC = () => {
  const [form, setForm] = useState({ current: '', newPass: '', confirm: '' });

  return (
    <div className="max-w-lg mx-auto">
      <Card className="mb-8 flex flex-col items-center p-8">
        <img src={user.avatar} alt="avatar" className="rounded-full w-20 h-20 mb-3" />
        <div className="font-semibold text-xl mb-1">{user.name}</div>
        <div className="text-sm text-dark-muted mb-1">{user.email}</div>
        <div className="text-xs text-dark-muted mb-2">{user.role}</div>
      </Card>
      <Card className="p-6">
        <div className="font-semibold mb-4">Change password</div>
        <form className="space-y-4 max-w-sm">
          <Input type="password" placeholder="Current password" value={form.current} onChange={e=>setForm(f=>({...f, current: e.target.value}))} required />
          <Input type="password" placeholder="New password" value={form.newPass} onChange={e=>setForm(f=>({...f, newPass: e.target.value}))} required />
          <Input type="password" placeholder="Confirm new password" value={form.confirm} onChange={e=>setForm(f=>({...f, confirm: e.target.value}))} required />
          <Button type="submit">Change password</Button>
        </form>
      </Card>
    </div>
  );
};

export default ProfilePage;

