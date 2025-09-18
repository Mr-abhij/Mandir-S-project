import React, { useState } from 'react';
import AuthorityLogin from '@/components/authority/AuthorityLogin';

const AuthorityPage = () => {
  const [authToken, setAuthToken] = useState<string | null>(
    localStorage.getItem('authority-token')
  );

  const handleLogin = (token: string) => {
    setAuthToken(token);
  };

  return <AuthorityLogin onLogin={handleLogin} />;
};

export default AuthorityPage;