import React from 'react';
import { Outlet } from 'react-router-dom';
import Card from '../components/ui/Card';

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg">
      <Card className="max-w-md w-full p-8 shadow-xl">
        <Outlet />
      </Card>
    </div>
  );
};

export default AuthLayout;
