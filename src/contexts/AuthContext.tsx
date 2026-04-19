// // import React, { createContext, useContext, useState, useCallback } from 'react';
// // import { User, UserRole } from '@/types';

// // interface AuthContextType {
// //   user: User | null;
// //   isAuthenticated: boolean;
// //   login: (email: string, password: string, role: UserRole) => Promise<boolean>;
// //   logout: () => void;
// // }

// // const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

// //   // On page refresh, restore user from localStorage
// //   const [user, setUser] = useState<User | null>(() => {
// //     const stored = localStorage.getItem('user');
// //     return stored ? JSON.parse(stored) : null;
// //   });

// //   const login = useCallback(async (
// //     email: string,
// //     password: string,
// //     role: UserRole
// //   ): Promise<boolean> => {

// //     // Call your Spring Boot backend directly
// //     const response = await fetch('http://localhost:8081/auth/login', {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ email, password }),
// //     });

// //     if (!response.ok) {
// //       // Backend returned error (wrong password, user not found, etc)
// //       const errorText = await response.text();
// //       throw new Error(errorText || 'Login failed');
// //     }

// //     const data = await response.json();
// //     // data = { token, email, role, userId }

// //     // Save token so other pages can use it for API calls
// //     localStorage.setItem('token', data.token);

// //     // Build user object from backend response
// //     const loggedInUser: User = {
// //       id: String(data.userId),
// //       name: data.email.split('@')[0], // use email prefix as name if no name field
// //       email: data.email,
// //       role: data.role?.toUpperCase() === 'ADMIN' ? 'admin' : 'user',
// //       department: 'General',
// //     };

// //     localStorage.setItem('user', JSON.stringify(loggedInUser));
// //     setUser(loggedInUser);
// //     return true;

// //   }, []);

// //   const logout = useCallback(() => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     setUser(null);
// //   }, []);

// //   return (
// //     <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (context === undefined) {
// //     throw new Error('useAuth must be used within an AuthProvider');
// //   }
// //   return context;
// // };

// import React, { createContext, useContext, useState } from 'react';
// import { User, UserRole } from '@/types';

// interface AuthContextType {
//   user: User | null;
//   isAuthenticated: boolean;
//   login: (email: string, password: string, role: UserRole) => Promise<void>;
//   logout: () => void;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(() => {
//     try {
//       const stored = localStorage.getItem('user');
//       return stored ? JSON.parse(stored) : null;
//     } catch { return null; }
//   });

//   const login = async (email: string, password: string, role: UserRole): Promise<void> => {
//     const response = await fetch('http://localhost:8081/auth/login', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email: email.trim(), password: password.trim() }),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(errorText || 'Invalid credentials');
//     }

//     const data = await response.json();

//     // data = { token, name, email, role, userId }
//     const loggedInUser: User = {
//       id: data.userId,
//       name: data.name,
//       email: data.email,
//       role: data.role?.toLowerCase() === 'admin' ? 'admin' : 'user',
//       department: '',
//     };

//     localStorage.setItem('token', data.token || 'DUMMY_TOKEN');
//     localStorage.setItem('user', JSON.stringify(loggedInUser));
//     setUser(loggedInUser);
//   };

//   const logout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// };



import React, { createContext, useContext, useState } from 'react';
import type { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });

  const login = async (email: string, password: string, role: UserRole): Promise<void> => {
    const response = await fetch('http://localhost:8081/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password: password.trim() }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Invalid credentials');
    }

    const data = await response.json();

    const loggedInUser: User = {
      id: data.userId,
      name: data.name,
      email: data.email,
      role: data.role?.toLowerCase() === 'admin' ? 'admin' : 'user',
      department: '',
    };

    localStorage.setItem('token', data.token || 'DUMMY_TOKEN');
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};