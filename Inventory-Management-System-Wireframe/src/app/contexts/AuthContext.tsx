import React, { createContext, useContext, useState } from 'react';

type UserRole = 'guest' | 'stock_keeper' | 'admin';

interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (role: UserRole | UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string) => {
    // Call backend API for authentication
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || 'Login failed');
    }

    const data = await res.json();
    // Store token for future use
    if (data.token) localStorage.setItem('auth_token', data.token);

    const uRole = (data.user?.Role || data.user?.role || 'stock_keeper') as UserRole;
    setUser({
      id: String(data.user?.Id || data.user?.id || data.user?.Id || 1),
      username: data.user?.Username || data.user?.username || username,
      email: data.user?.Email || data.user?.email || `${username}@example.com`,
      role: uRole,
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_token');
  };

  const hasRole = (roles: UserRole | UserRole[]): boolean => {
    if (!user) return false;
    const roleArray = Array.isArray(roles) ? roles : [roles];
    return roleArray.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      logout,
      hasRole 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
